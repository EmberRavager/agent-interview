# Agent 面试题精选

定期检索 GitHub、公开面经和技术社区里的 AI Agent 面试题。按考点去重，保留题目出处，每道题下面给一段适合面试口述的 AI 参考回答。

**第 01 期 · 2026-12-27**　从 3 个公开 GitHub 题库选编 32 题，分为 8 类。题干按考点改写，场景细节有调整。答案由 AI 独立撰写，供复习讨论。

[在线搜索与自测](https://emberravager.github.io/agent-interview/guide/) · [全部题目索引](guide/09_interview_roadmap.md) · [选题说明与来源](guide/00_overview.md)

## 按主题复习

| 分类 | 题号 | 试答一题 |
| --- | --- | --- |
| [Agent 设计与多智能体](guide/01_agent_foundations.md) | 01–04 | 退款审批流程固定，还需要 Agent 吗？ |
| [上下文、记忆与 RAG](guide/02_context_engineering.md) | 05–08 | 知识库能搜到意思相近的段落，却找不到具体型号，怎么改？ |
| [工具调用、MCP 与 Skills](guide/03_tools_protocols.md) | 09–12 | 工具参数完全符合 JSON Schema，为什么还要拦截？ |
| [任务恢复与并发写入](guide/04_runtime_durable_execution.md) | 13–16 | 用户点了取消，为什么后台还可能继续执行？ |
| [Coding Agent 与研发实践](guide/05_harness_coding_agents.md) | 17–20 | Coding Agent 改完文件以后，下一轮依据什么行动？ |
| [权限、审批与数据隔离](guide/06_safety_permission_hitl.md) | 21–24 | 用户批准发邮件后，模型又换了收件人，原批准还有效吗？ |
| [评测与故障归因](guide/07_observability_evals.md) | 25–28 | 简历写准确率从 70% 升到 90%，面试官会要哪些证据？ |
| [流式交互、容量与成本](guide/08_production_system_design.md) | 29–32 | 怎样降低 Agent 成本，又能证明效果没变差？ |

## 更新计划

计划每两周检索一次公开资料。优先收录有具体场景、能区分不同解法的问题。重复考点合并，新追问补入原题，修订时记录日期与出处。各期保留独立版本，方便回看。

欢迎[提交面试题或纠错](https://github.com/EmberRavager/agent-interview/issues/new)。请附岗位、题意、追问或公开链接，隐去个人和公司保密信息。
