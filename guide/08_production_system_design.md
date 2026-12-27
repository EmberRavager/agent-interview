# 流式交互、容量与成本

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q29"></a>

## 29　刷新页面后，怎么接着看 Agent 的流式输出？

**AI 参考回答**　服务端按任务保存带序号的事件。页面重开时带上任务 ID 和已读游标，鉴权后补发后续事件，客户端按序号去重。历史过期就先取最新快照。

[题源 · Agent 岗位面试题解 第 2 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/07-realtime-sse-websocket.md#L14)

<a name="q30"></a>

## 30　同时有 1000 个任务，就要开 1000 个 Worker 吗？

**AI 参考回答**　先区分排队、等待审批和正在计算的任务。用目标吞吐乘平均占用时间估算执行并发，再按模型限额、连接池和压测结果调整。

[题源 · Agent Interview Questions 第 52 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L608)

<a name="q31"></a>

## 31　模型服务偶尔限流，为什么加了重试反而更慢？

**AI 参考回答**　多层同时重试会放大请求量。统一重试入口，遵守服务端等待提示，采用带随机抖动的退避，并设置总时限和重试预算。

[题源 · Agent Interview Questions 第 51 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L601)

<a name="q32"></a>

## 32　怎样降低 Agent 成本，又能证明效果没变差？

**AI 参考回答**　先按成功任务统计模型、工具和重试总成本，再针对占比最大的环节做缓存、上下文裁剪或模型分流。用相同任务集比较成功率、延迟和单位成本。

[题源 · Agent 岗位面试题解 第 8 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/04-prompt-context-cost.md#L84)

[回到目录](README.md)
