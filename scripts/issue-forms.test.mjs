import assert from "node:assert/strict";
import test from "node:test";
import {
  cleanSubmittedMarkdownBody,
  normalizeAssignmentChoice,
  normalizeIssueFormValue,
  parseIssueForm,
} from "./issue-forms.mjs";

const homeworkLabels = [
  "选择作业",
  "GitHub 用户名",
  "学号（唯一用户 ID）",
  "姓名或公开昵称",
  "本次提交标题",
  "作业正文",
  "提交前确认",
];

test("解析 Issue 表单，并保留作业正文中的三级标题", () => {
  const body = `### 选择作业

week-01-deep-research

### GitHub 用户名

test-user

### 学号（唯一用户 ID）

2026000000000

### 姓名或公开昵称

测试同学

### 本次提交标题

我的标题

### 作业正文

## 问题

正文第一段。

### 我的分析

这是学生自己的三级标题，不应截断正文。

### 提交前确认

- [x] 我确认公开
- [x] 我知道会创建 PR`;

  const fields = parseIssueForm(body, homeworkLabels);
  assert.equal(fields["选择作业"], "week-01-deep-research");
  assert.equal(fields["GitHub 用户名"], "test-user");
  assert.equal(fields["学号（唯一用户 ID）"], "2026000000000");
  assert.match(fields["作业正文"], /这是学生自己的三级标题/);
  assert.match(fields["提交前确认"], /创建 PR/);
});

test("空选项归一化", () => {
  assert.equal(normalizeIssueFormValue("_No response_"), "");
  assert.equal(normalizeIssueFormValue("保留内容"), "保留内容");
});

test("兼容 Windows CRLF 换行", () => {
  const body = [
    "### 选择作业",
    "",
    "week-01-deep-research",
    "",
    "### GitHub 用户名",
    "",
    "test-user",
    "",
    "### 学号（唯一用户 ID）",
    "",
    "2026000000000",
    "",
    "### 姓名或公开昵称",
    "",
    "测试同学",
    "",
    "### 本次提交标题",
    "",
    "Windows 提交",
    "",
    "### 作业正文",
    "",
    "这是使用 Windows 换行符提交的正文内容。",
    "",
    "### 提交前确认",
    "",
    "- [x] 确认",
  ].join("\r\n");

  const fields = parseIssueForm(body, homeworkLabels);
  assert.equal(fields["GitHub 用户名"], "test-user");
  assert.equal(fields["学号（唯一用户 ID）"], "2026000000000");
  assert.match(fields["作业正文"], /Windows 换行符/);
  assert.match(fields["提交前确认"], /确认/);
});

test("兼容历史 Ruby 哈希下拉框值与括号作业 ID 格式", () => {
  const assignments = [{ id: "week-01-deep-research", title: "我的课题深度研究案例" }];
  assert.equal(
    normalizeAssignmentChoice(
      '{"label" => "我的课题深度研究案例", "value" => "week-01-deep-research"}',
      assignments,
    ),
    "week-01-deep-research",
  );
  assert.equal(
    normalizeAssignmentChoice("我的课题深度研究案例 (week-01-deep-research)", assignments),
    "week-01-deep-research",
  );
  assert.equal(
    normalizeAssignmentChoice("week-01-deep-research", assignments),
    "week-01-deep-research",
  );
});

test("自动剥离 render:markdown 代码围栏与误贴的 YAML front matter", () => {
  const wrapped = [
    "```markdown",
    "---",
    "assignment: week-01-deep-research",
    "github: octocat",
    'studentId: "2026000000000"',
    "---",
    "",
    "## 研究问题",
    "",
    "这里是真正的正文。",
    "```",
  ].join("\n");

  assert.equal(cleanSubmittedMarkdownBody(wrapped), "## 研究问题\n\n这里是真正的正文。");
});

