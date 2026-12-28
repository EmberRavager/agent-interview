# Agent 编排与框架 · 31 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 11 题](#easy) → [中等 · 12 题](#medium) → [困难 · 8 题](#hard)

<a name="easy"></a>

## 简单 · 11 题

### 009　项目为什么选 LangGraph？工作流如何组织？

**简单 · AI 参考回答**　**当流程需要带着状态反复回退、暂停审批和断点恢复时，我才会优先考虑 LangGraph。**

比如检索问答里，检索、生成和证据核验各是一个节点。状态记录引用和尝试次数，证据不足就改写查询回到检索，超过上限则交人工。配置持久化检查点后，可以从保存的状态继续。

如果只是检索一次再生成，顺序函数更容易维护。即使用了检查点，重放时的外部写入仍要单独防重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 128　LangChain、LangGraph、LlamaIndex 各擅长什么？

**简单 · AI 参考回答**　**接模型和工具可先看 LangChain，控制有状态流程看 LangGraph，围绕私有数据做检索看 LlamaIndex。**

LangChain 提供模型与工具集成，LangGraph 组织有状态流程，LlamaIndex 偏数据接入与检索，可组合使用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 168　LangGraph 的 checkpoint 起什么作用？

**简单 · AI 参考回答**　**Checkpoint 让工作流能从已保存的执行状态继续，避免每次都从头跑。**

在执行边界保存线程状态和下一步信息，支持暂停、恢复和检查历史。外部写入仍需幂等。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-dev-first-round-2916102/)

### 214　Coze 可视化工作流与原生 Agent 模式有什么差别？

**简单 · AI 参考回答**　**两者的关键区别是下一步由流程图预先指定，还是由模型根据现场结果选择。**

前者预设节点和分支，后者按任务动态选工具。可预测步骤适合前者，开放探索适合后者。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[扣子 Coze Studio · 工作流和资源编排](https://github.com/coze-dev/coze-studio/blob/main/README.zh_CN.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 242　LangGraph 中 reducer 负责什么？

**简单 · AI 参考回答**　**Reducer 决定某个状态字段收到新值时，如何把它和旧值合并。**

reducer 是字段级合并函数。比如 messages 用 add_messages，遇到相同 ID 会更新消息，新 ID 则追加。普通单值字段在同一超步收到多次写入可能报错，应明确合并方式或限制写入者。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 536　Reflection 与 ReAct 分别解决什么问题？

**简单 · AI 参考回答**　前者对已有结果做评价和修订，后者根据外部观察选择动作。结果可验证时反思更有效。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

### 537　模型已经很强，为什么仍需要 Harness？

**简单 · AI 参考回答**　模型无法自行保证权限、执行环境和验收结果。把这些放进运行时才能稳定验证同类任务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic 长任务](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

### 584　Eino 框架提供哪些编排能力？

**简单 · AI 参考回答**　提供模型、工具、检索器等组件抽象，通过链或图组织调用，可在执行阶段接入回调和流式处理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Eino 文档](https://www.cloudwego.io/docs/eino/overview/)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-ai-fullstack-first-2949892/)

### 709　Eino 的 ADK 和 Graph 如何选？

**简单 · AI 参考回答**　ADK 封装智能体循环和协作，Graph 显式定义节点与边。流程明确时用图，需要动态行动时用 ADK。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Eino 文档](https://www.cloudwego.io/docs/eino/overview/)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 750　什么情况下 LangGraph 会增加开发成本？

**简单 · AI 参考回答**　简单线性调用也要维护状态和节点契约。图变大后还需处理状态迁移、分支覆盖与检查点兼容。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

### 792　AgentScope 中如何让智能体具备外部能力？

**简单 · AI 参考回答**　在使用 Toolkit 的 AgentScope 版本中，先按函数签名和说明注册工具，再把工具集传给智能体。模型提出调用，运行时校验参数与权限，执行后回填结果。用一条真实请求检查工具是否可见、可调用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AgentScope](https://doc.agentscope.io/tutorial/task_tool.html)
- 开源实现　[AgentScope Toolkit](https://github.com/agentscope-ai/agentscope/blob/main/src/agentscope/tool/_toolkit.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[AgentScope 中文](https://github.com/agentscope-ai/agentscope/blob/main/README_zh.md)

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

<a name="medium"></a>

## 中等 · 12 题

### 125　LangGraph 中怎样实现消息压缩？

**中等 · AI 参考回答**　在摘要节点保留近期对话，把更早内容压成带来源的摘要写入独立字段。若消息字段用 add_messages，返回短列表不会自动删旧消息，应显式发出 RemoveMessage，并保证工具调用与结果成对保留。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 443　LangGraph 的多个子图怎样传递状态？

**中等 · AI 参考回答**　共用字段可直接映射，私有状态由包装节点转换输入与输出。明确并发归并和命名空间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 父子图的状态映射](https://docs.langchain.com/oss/python/langgraph/use-subgraphs)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 444　为什么把三个阶段拆成子图而非一条 Pipeline？

**中等 · AI 参考回答**　需要独立循环、局部状态或复用时拆图便于测试与恢复。纯顺序步骤保留流水线更简单。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 父子图的状态映射](https://docs.langchain.com/oss/python/langgraph/use-subgraphs)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 535　长流程如何确保每一步都能按预期推进？

**中等 · AI 参考回答**　为每步定义前置条件、输出契约和验收信号，缺失关键证据时禁止推进，保留可恢复位置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

### 708　除 Go 生态外，为什么考虑 Eino？

**中等 · AI 参考回答**　用具体需求说明组件接口、图编排、流式传递和回调能省掉哪些胶水代码，再交代调试成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Eino 文档](https://www.cloudwego.io/docs/eino/overview/)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 751　Deep Agents、Pi SDK 和 LangGraph 分别适合什么需求？

**中等 · AI 参考回答**　需要现成规划和文件工具可看 Deep Agents，嵌入可定制编码循环可看 Pi，显式控制分支和恢复可选 LangGraph。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)
- 开源实现　[Pi Session](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/src/core/agent-session.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

### 761　LangGraph 怎样限制循环节点不断扩展任务？

**中等 · AI 参考回答**　在状态中记录预算和已处理项，用条件边检查进度并转到结束节点，设置递归上限兜底。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

### 911　Java 网页生成服务为什么考虑 LangGraph4j？

**中等 · AI 参考回答**　可在 JVM 内表达生成、校验、修复分支并复用 Java 服务，需验证持久化和模型适配是否满足需求。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph4j](https://github.com/langgraph4j/langgraph4j/blob/main/README.md)
- 开源实现　[LangGraph4j](https://github.com/langgraph4j/langgraph4j/blob/main/langgraph4j-core/src/main/java/org/bsc/langgraph4j/StateGraph.java)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino](https://github.com/cloudwego/eino/blob/main/README.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

### 935　多个 Skill 串联时怎样设置每一步的放行标准？

**中等 · AI 参考回答**　给每步定义输出模式、业务不变量和验收样例，失败只回到责任步骤，过关的结果按版本复用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Agent Skills · 参考校验器](https://github.com/agentskills/agentskills/blob/main/skills-ref/src/skills_ref/validator.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

### 944　LangChain 的 LCEL 相比手工串接 Chain 改善了什么？

**中等 · AI 参考回答**　用 Runnable 接口组合串行和并行步骤，共享调用、批处理与异步接口。流式效果仍取决于各组件。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain 流式事件](https://docs.langchain.com/oss/python/langchain/streaming)
- 开源实现　[LangChain Runnable](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/runnables/base.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[哔哩哔哩 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bilibili-ai-agent-development-first-round-933730597812334592/)

### 953　从链式调用改为图编排，节点接口应该怎样抽象？

**中等 · AI 参考回答**　节点声明所需状态、运行依赖和输出增量，条件边负责流转，运行时统一处理取消、重试与追踪。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hundsun-ai-app-2916725/)

### 998　Deep Agents 为什么要把模型适配与执行框架解耦？

**中等 · AI 参考回答**　规划、文件管理和子任务调度可以复用。适配层统一消息与工具接口，并显式处理不同模型的能力差异。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[杭州微链 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/weilian-ai-application-development-2915481/)

<a name="hard"></a>

## 困难 · 8 题

### 182　LangGraph 的图执行原理是什么？

**困难 · AI 参考回答**　LangGraph 以超步推进。活跃节点读取本轮状态并返回局部更新，运行时按字段合并后，下一轮节点才能看到新值。没有活跃节点和在途消息时结束，循环还要设置步数上限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-round-2917127/)

### 519　Planner、Executor、Critic 互相等待怎么办？

**困难 · AI 参考回答**　由调度器维护等待关系，检测环路并收回超时任务。共享状态只通过明确的迁移规则提交。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 520　切换编排策略怎样防止消费旧事件或重复执行？

**困难 · AI 参考回答**　给计划分配递增版本，丢弃过期事件，跨计划复用业务幂等键，并设置切换冷却期。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 请求令牌、迟到请求与安全重试](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 564　实时多模态交互该用状态图还是轻量流式编排？

**困难 · AI 参考回答**　连续音视频走低延迟流式通道，需要跨轮决策、暂停与恢复的环节交给状态图，避免逐帧持久化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 实时交互](https://developers.openai.com/api/docs/guides/realtime-conversations/)
- 开源实现　[OpenAI realtime](https://github.com/openai/openai-python/blob/main/src/openai/resources/realtime/realtime.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

### 719　Cordis 插件卸载后如何恢复其注册前的状态？

**困难 · AI 参考回答**　优先把监听器和定时器注册在插件上下文中。外部资源自行保存清理函数，在 dispose 时取消订阅并释放连接。覆盖过的服务只在仍由本插件持有时恢复，重复装卸后检查监听器数量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Koishi 插件生命周期](https://koishi.chat/zh-CN/guide/plugin/lifecycle.html)
- 开源实现　[Cordis 事件](https://github.com/cordiverse/cordis/blob/main/packages/core/src/events.ts)
- 论文与评测　[Python 资源清理](https://github.com/python/cpython/blob/main/Lib/test/test_contextlib.py)（测试选读）检查资源退出时的清理行为，框架生命周期需要另行验证。
- 国内开发实践　[Koishi 中间件清理](https://github.com/koishijs/koishi/blob/master/packages/core/src/session.ts)

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

### 894　动态工作流如何在运行时增加节点？

**困难 · AI 参考回答**　如果只是数量不定，可用 LangGraph 的 Send 把不同输入派给同一个已注册节点。若确实要引入新节点类型，先验证白名单、依赖和预算，再编译新图，旧实例按版本继续运行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

### 895　上千种业务能共享同一个 Agent 流程吗？

**困难 · AI 参考回答**　抽取鉴权、编排、重试和观测等公共部分，业务差异放在能力注册、策略和验收条件中。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AgentBench · 交互环境中的智能体评估](https://arxiv.org/html/2308.03688v1)（正文选读）AgentBench 将交互失败与任务成功分开统计，重复输出是失败情形之一。
- 国内开发实践　[扣子 Coze Studio · 工作流和资源编排](https://github.com/coze-dev/coze-studio/blob/main/README.zh_CN.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

### 975　所有图节点共享全局状态会引入什么额外成本？

**困难 · AI 参考回答**　节点间隐式耦合增加，并行更新可能冲突，快照也会变大。限制字段可见范围并声明合并规则。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hundsun-ai-app-2916725/)
