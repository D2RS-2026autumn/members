---
assignment: week-02-analysis
github: "Zengjia12"
studentId: "2026303120541"
studentName: "曾佳"
title: "人工智能应用学习笔记：ai-learning-notes"
submittedAt: "2026-12-12T13:04:41.000Z"
repositoryName: "ai-learning-notes"
repositoryUrl: "https://github.com/Zengjia12/ai-learning-notes"
pagesUrl: "https://zengjia12.github.io/ai-learning-notes/"
---

## 项目仓库

[Zengjia12/ai-learning-notes](https://github.com/Zengjia12/ai-learning-notes)

## 公开访问

[https://zengjia12.github.io/ai-learning-notes/](https://zengjia12.github.io/ai-learning-notes/)

## 特色说明

这份笔记记录的是我自己完整走完一遍的操作流程：装环境 → 把 DeepSeek 配进 Codex → 建一个项目 → 让 AI 结对改代码 → 推到 GitHub 开 Pages 拿到链接。
组织上按真实执行顺序排列，每步确认没问题再往下走，而不是把知识点拆成互不相干的小节；最容易卡的第 3、6 章篇幅最长，前两章属于体力活，照做就行。内容不求全，只写真正让人停下来的地方——目目录别用中文路径、DeepSeek 没余额直接返回 402、配完发现 codex 命令不存在——这些坑写在对应步骤里，而不是统一放到末尾的 FAQ。
技术上是一个纯静态单页，没有框架、没有构建依赖：Markdown 源文件放在 content/，build.mjs 编译成一个 content.js，前端用 hash 路由渲染。在此之上实现了自动目录、全文搜索（/ 唤出，↑↓ 选择）、阅读进度条、明暗主题切换、移动端抽屉侧栏和上下章翻页。整套东西可以直接部署到 GitHub Pages。
