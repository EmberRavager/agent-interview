# Coding Agent 与研发实践

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q17"></a>

## 17　Coding Agent 改完文件以后，下一轮依据什么行动？

**AI 参考回答**　读取变更差异，执行与需求相关的测试，再依据失败信息定位原因。满足验收条件就结束，多次修复无进展时保留现场并报告阻塞点。

[题源 · Agent 岗位面试题解 第 2 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/02-ai-coding-tools.md#L18)

<a name="q18"></a>

## 18　AI 写的代码测试全绿，Review 时还看什么？

**AI 参考回答**　先核对需求和实际改动范围，再查权限边界、异常路径和数据兼容性。特别检查测试是否也被改弱，用独立用例复现原问题。

[题源 · Agent 岗位面试题解 第 3 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/03-ai-workflow.md#L19)

<a name="q19"></a>

## 19　让 AI 测试登录页面，看到成功提示就算通过吗？

**AI 参考回答**　还要验证登录后的受限页面能访问、刷新后状态正确，并补测错误密码和会话失效。测试账号和数据单独隔离，避免影响真实用户。

[题源 · Agent 岗位面试题解 第 7 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/03-ai-workflow.md#L51)

<a name="q20"></a>

## 20　怎么证明 AI 编程真的节省了团队时间？

**AI 参考回答**　按任务类型和复杂度分组，对比从接单到合并的中位耗时，同时跟踪评审工时、返工和线上缺陷。样本太少时只报告观察结果。

[题源 · Agent 岗位面试题解 第 5 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/03-ai-workflow.md#L35)

[下一组 · 权限、审批与数据隔离](06_safety_permission_hitl.md)
