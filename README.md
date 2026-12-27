# Agent Atlas · 国内 Agent 工程师面试题库

[在线刷题与自测](https://emberravager.github.io/agent-interview/guide/) · [查看 19 篇面经](guide/sources.md) · [提交题目或纠错](https://github.com/EmberRavager/agent-interview/issues/new)

定期从国内求职社区、技术论坛和 GitHub 寻找公开面经，回到原帖核对问法，按考点合并重复题。每题附一段简短的 AI 参考回答和原帖链接。

**第 01 期 · 2026-12-27**　100 道题，10 个专题。选自 18 篇牛客帖子和 1 篇 LINUX DO 分享。公司及面试经历来自发帖者自述，未经企业核实。部分原帖只公开了节选，仅收录可读部分的完整提问。

在线版可按公司或原帖筛选，随机抽取最多 10 题练习。收藏、待复习和已掌握记录仅保存在当前浏览器。

## 专题目录

| 专题 | 题号 | 面试问题举例 |
| --- | --- | --- |
| [Agent 架构与推理](guide/01_architecture.md) | 001–010 | 风控归因为什么拆成三级 Agent？单层做不到吗？ |
| [RAG 与检索](guide/02_retrieval.md) | 011–020 | 为什么同时保留 BM25 和向量检索？ |
| [上下文与记忆](guide/03_context.md) | 021–030 | 主 Agent 给子 Agent 传上下文，摘要丢字段怎么办？ |
| [MCP 与工具调用](guide/04_tools.md) | 031–040 | MCP 旧版 HTTP + SSE 和 Streamable HTTP 有何区别？ |
| [运行时与故障恢复](guide/05_runtime.md) | 041–050 | 工单创建超时，但外部系统可能已写入，如何恢复？ |
| [评测与优化](guide/06_evaluation.md) | 051–060 | 如何设计 Agent 的评测集并维护 Golden Set？ |
| [Harness 与 AI 编程](guide/07_harness.md) | 061–070 | Harness 和 LangChain 的区别是什么？ |
| [多智能体与安全](guide/08_coordination.md) | 071–080 | 多 Agent 并行时会争哪些资源，如何隔离？ |
| [业务场景设计](guide/09_scenarios.md) | 081–090 | 用户要周末去南京两天，行程 Agent 如何编排工具？ |
| [服务与工程实践](guide/10_engineering.md) | 091–100 | SSE 与 WebSocket 有何区别？后者是半双工吗？ |

## 收录规则

计划每两周检索一次。优先选择能读到问题原文、岗位背景明确的面试分享。题干做缩写与转述，保留影响解法的条件。招聘信息、预测题与无出处练习题不纳入面经。AI 回答仅供复习，欢迎附证据纠错。

如需贡献，请提供公开原帖、岗位和问题位置，避免提交个人隐私或保密信息。网页数据在 [bank.js](guide/bank.js)，更新时请同步专题文档。
