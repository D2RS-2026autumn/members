---
assignment: week-02-analysis
github: pxbxyw
studentId: "2026303120534"
studentName: "庞贤波"
title: "知补 AI 学习笔记：七篇课程笔记构成的可离线检索前端应用"
submittedAt: "2026-12-12T11:46:04+08:00"
repositoryName: ai-learning-notes
repositoryUrl: https://github.com/pxbxyw/ai-learning-notes
pagesUrl: https://pxbxyw.github.io/ai-learning-notes/
---

## 项目简介

「知补 AI 学习笔记」把《人工智能应用》的课程内容整理成 7 篇结构化笔记，并做成一个不需要后端、可离线使用的网页应用。源码与在线版本都已公开，打开网页即可阅读全部内容，也可以在本地直接新建、编辑自己的笔记。

## 笔记内容

7 篇笔记对应课程主线，正文合计约 1.3 万字：

1. **认识 AI**：上下文窗口与 token 的关系、主流模型的定位差异、预训练—后训练—推理三段式训练流程。
2. **深度研究 vs 普通对话**：检索、核验、综述三步的差别，各自适合什么问题，成本差在哪。
3. **把 Codex 接入 DeepSeek API**：`config.toml` 中 `model_provider`、`wire_api` 的写法，环境变量与验证命令，以及接入后的成本优势。
4. **为什么建「项目」而不是每次开新对话**：上下文复用、`AGENTS.md` 写约定、可追溯与可协作。
5. **GitHub 入门与 week-01 作业提交**：Fork → 分支 → PR 的完整路径，front matter 各字段的要求。
6. **部署到 GitHub Pages**：Actions 自动构建流程与常见 404 的排查顺序。
7. **Skill 机制**：`SKILL.md` 的结构、渐进式加载原理，以及用与不用 Skill 的实际差别。

每篇笔记都带有分类、标签、我的补充、AI 追问和资料链接，正文里的关键数据都回原文核对过。

## 组织方式

按「AI 基础 / AI 使用 / 工程实践 / 课程作业」四类归档；检索框支持按标题、正文、标签全文搜索；另有「收藏」和「最近浏览」两个快捷入口，标签可点击下钻。

## 技术实现

- 纯静态前端，无框架、无构建步骤，原生 HTML / CSS / JavaScript。
- 笔记数据存放在浏览器 IndexedDB，支持整库 JSON 导出与导入，换设备可迁移。
- Service Worker 采用网络优先策略缓存，断网也能打开。
- 设置项里可填写 provider / endpoint / model / key，对接 OpenAI 兼容端点（如 DeepSeek）。
- 用 `SEED_VERSION` 做示例数据版本迁移，避免旧访客一直看到过期内容。
- 通过 GitHub Actions 自动构建并部署到 Pages。

## 最值得展示的三点

1. **内容与载体合一**：7 篇笔记既是作业，也是一次完整的前端实践，读内容的人同时能看到实现。
2. **数据在本地**：不需要登录和服务器，笔记留在自己的浏览器里，隐私可控。
3. **阅读体验**：深色模式、网格 / 列表双视图、长文正文排版，适合长时间读笔记。
