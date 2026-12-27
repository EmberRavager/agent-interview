# Agent 设计与多智能体

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q01"></a>

## 01　退款审批流程固定，还需要 Agent 吗？

**AI 参考回答**　规则明确的金额校验、审批和退款由代码执行。只有读懂自由文本、补问缺失信息等步骤需要模型判断，这样每次退款都能追溯。

[题源 · Agent Interview Questions 第 1 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L47)

<a name="q02"></a>

## 02　一个模型能兼任多个角色，什么时候值得拆成多 Agent？

**AI 参考回答**　先用单 Agent 做基线。子任务能独立验收、需要不同权限或可并行时再拆，比较同一批任务的成功率、耗时和成本，算上协调开销。

[题源 · Agent 岗位面试题解 第 3 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/01-agent-architecture.md#L25)

<a name="q03"></a>

## 03　Agent 换着关键词查同一件事，怎样让它停下来？

**AI 参考回答**　比较最近几轮新增的证据和任务进度。连续无进展就换数据源或向用户澄清，达到时间或费用上限时停止，并说明还缺什么。

[题源 · Agent Interview Questions 第 6 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L199)

<a name="q04"></a>

## 04　模型说任务完成了，系统凭什么相信它？

**AI 参考回答**　把目标写成可检查的条件。例如订票要查订单号、乘客和出票状态。缺少回执时保留待核验状态，不能只看模型最后一句话。

[题源 · Agent Interview Questions 第 5 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L185)

[下一组 · 上下文、记忆与 RAG](02_context_engineering.md)
