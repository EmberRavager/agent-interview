# 第 01 期 · 全部题目

先口述，再点击题目核对参考回答。

## Agent 设计与多智能体

- [01　退款审批流程固定，还需要 Agent 吗？](01_agent_foundations.md#q01)
- [02　一个模型能兼任多个角色，什么时候值得拆成多 Agent？](01_agent_foundations.md#q02)
- [03　Agent 换着关键词查同一件事，怎样让它停下来？](01_agent_foundations.md#q03)
- [04　模型说任务完成了，系统凭什么相信它？](01_agent_foundations.md#q04)

## 上下文、记忆与 RAG

- [05　对话压缩后，用户明确说过的限制丢了怎么办？](02_context_engineering.md#q05)
- [06　知识库能搜到意思相近的段落，却找不到具体型号，怎么改？](02_context_engineering.md#q06)
- [07　RAG 回答错了，怎么判断该改切块、召回还是重排？](02_context_engineering.md#q07)
- [08　新旧两版政策都被搜到了，怎么避免引用过期条款？](02_context_engineering.md#q08)

## 工具调用、MCP 与 Skills

- [09　Function Calling、MCP 和 Skill 在一次任务里各管什么？](03_tools_protocols.md#q09)
- [10　工具从 10 个涨到 1000 个，每轮都要把说明发给模型吗？](03_tools_protocols.md#q10)
- [11　工具参数完全符合 JSON Schema，为什么还要拦截？](03_tools_protocols.md#q11)
- [12　三个工具可以并行调用，其中一个失败了，要全部重跑吗？](03_tools_protocols.md#q12)

## 任务恢复与并发写入

- [13　创建工单超时，重启后能直接再建一张吗？](04_runtime_durable_execution.md#q13)
- [14　旧 Worker 卡住后又恢复了，怎么防止它覆盖新结果？](04_runtime_durable_execution.md#q14)
- [15　第六步执行时进程崩了，如何判断从哪里继续？](04_runtime_durable_execution.md#q15)
- [16　用户点了取消，为什么后台还可能继续执行？](04_runtime_durable_execution.md#q16)

## Coding Agent 与研发实践

- [17　Coding Agent 改完文件以后，下一轮依据什么行动？](05_harness_coding_agents.md#q17)
- [18　AI 写的代码测试全绿，Review 时还看什么？](05_harness_coding_agents.md#q18)
- [19　让 AI 测试登录页面，看到成功提示就算通过吗？](05_harness_coding_agents.md#q19)
- [20　怎么证明 AI 编程真的节省了团队时间？](05_harness_coding_agents.md#q20)

## 权限、审批与数据隔离

- [21　网页里出现要求 Agent 外发文件的文字，怎么处理？](06_safety_permission_hitl.md#q21)
- [22　用户批准发邮件后，模型又换了收件人，原批准还有效吗？](06_safety_permission_hitl.md#q22)
- [23　同一个助手服务多家公司，怎么避免跨租户读到历史记录？](06_safety_permission_hitl.md#q23)
- [24　读取文件也需要人工审批吗？](06_safety_permission_hitl.md#q24)

## 评测与故障归因

- [25　换了更强的模型，任务成功率却下降，先查什么？](07_observability_evals.md#q25)
- [26　怎么把一次线上失败变成以后能反复跑的测试？](07_observability_evals.md#q26)
- [27　简历写准确率从 70% 升到 90%，面试官会要哪些证据？](07_observability_evals.md#q27)
- [28　用另一个大模型给答案打分，怎么知道它评得准？](07_observability_evals.md#q28)

## 流式交互、容量与成本

- [29　刷新页面后，怎么接着看 Agent 的流式输出？](08_production_system_design.md#q29)
- [30　同时有 1000 个任务，就要开 1000 个 Worker 吗？](08_production_system_design.md#q30)
- [31　模型服务偶尔限流，为什么加了重试反而更慢？](08_production_system_design.md#q31)
- [32　怎样降低 Agent 成本，又能证明效果没变差？](08_production_system_design.md#q32)
