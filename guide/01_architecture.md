# Agent 架构与推理 · 38 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 19 题](#easy) → [中等 · 12 题](#medium) → [困难 · 7 题](#hard)

<a name="easy"></a>

## 简单 · 19 题

### 002　Agent 和一次普通的大模型调用有什么区别？

**简单 · AI 参考回答**　**单次模型调用给出一次输出，Agent 是让模型根据行动结果持续选择下一步、推进任务的系统。**

比如修 Bug，模型一次就能生成补丁，甚至能请求运行测试。要让它接着排查，外层程序（Harness）得记住修复目标和代码改动，检查权限，调用测试工具，再把报错交回模型。模型据此决定改代码、检查环境，还是提交结果。程序负责验收和限制尝试次数。

固定工作流也能读报错、走分支。区别在于谁选路径。如果代码写死了“连接失败就重启服务”，这是预设分支。如果模型结合报错和最近的配置变更，决定先核对端口，这一步的决策权就交给了模型。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

### 003　ReAct 的三个环节在代码里分别传什么？

**简单 · AI 参考回答**　**ReAct 的一次循环里，模型根据目标和已有观察做判断，执行器接收动作和参数，环境返回的结果成为下一轮的观察。**

原论文的示例用 Thought、Action、Observation 三段文本串起这个过程。现在用工具调用接口实现时，可以只交换结构化的动作和结果，不要求模型输出内部推理文本。

比如查订单 A17，模型请求调用 get_shipping，参数是订单号 A17，调用 ID 是 c1。程序校验并执行后，把“尚未揽收”连同 c1 交回模型。若查询超时，就返回超时错误。前者能解释物流进度，后者只能说明还没查到。工具调用接口负责传递动作，拿结果继续决策才构成循环。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 004　ReAct 和先规划再执行各适合什么任务？

**简单 · AI 参考回答**　**下一步依赖现场发现时，我会用 ReAct。子任务和依赖能提前确定时，我会先规划再执行。**

排查接口变慢，先看耗时落在哪一段，再决定查连接池还是模型服务。ReAct 能根据新证据及时换方向，代价是每多一轮决策，通常就多一次模型调用和串行等待。

做月报可以先统一统计口径，再并行拉取各地区数据。这样有机会缩短总耗时，但规划本身也有成本。要是把付款日期误写成下单日期，所有分支都会跟着算错。所以我会先用一小批跨月订单核对口径，再批量执行，异常地区单独排查。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Plan-and-Solve · 先规划后求解](https://arxiv.org/html/2305.04091v1)（正文选读）实验分析先规划对漏步和计算错误的影响，研究对象主要是推理题。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

### 005　Planner、Executor 和 Checker 在循环里怎样分工？

**简单 · AI 参考回答**　**Planner 把目标拆成步骤和验收条件，Executor 执行并交回证据，Checker 核对结果，再决定交付、重试还是改计划。**

比如导出上月已付款订单。执行器生成文件后，检查器读回文件，按同一数据快照核对订单 ID、重复项和逐单金额。只比行数会漏掉“一单重复、一单缺失”。文件损坏就重新导出，筛选口径错了就改计划。

Checker 也可能犯同一个错。如果导出和验收复用同一条错误查询，两边会一起漏单。我会用同一截止时点的支付对账记录交叉检查，并用“上月下单、本月付款应排除，前月下单、上月付款应纳入”的边界样本测试检查器。两边对不上，就暂停交付，先查清差异。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

### 006　上一轮执行结果怎样传给下一轮？

**简单 · AI 参考回答**　**先把工具请求和结果按调用 ID 配对，写入任务状态，再把下一步需要的状态放进模型输入。**

比如 c1 查订单 A，c2 查订单 B。即使 B 先返回，也能按 ID 找到对应请求。同一订单可能查两次，光靠订单号无法区分这两次调用。大结果可以单独保存，传给模型的是关键数字、异常样本和原始结果的引用。

长任务还要把状态和待执行步骤存成持久化检查点，进程重启后按任务 ID 恢复。最棘手的是退款已成功、回执却没来得及保存。这时要先用业务单号查账，确认状态后再继续。检查点能恢复进度，防止重复退款还得靠业务幂等。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

### 007　Agent 怎么判断分析已经结束？

**简单 · AI 参考回答**　**分析是否完成取决于证据能否支撑用户要的结论。开放式任务还要判断，再查一步有没有可能改变决策。**

比如用户问“接口慢在哪”，一条请求耗时 3 秒，其中 2.8 秒在等数据库连接，已经能解释这条请求。但如果用户要决定是否扩容，就值得再查连接为什么被占住。慢查询和连接池容量不足，对应的处理方案不同。

每次继续查之前，我会先想清楚，什么结果会让我改建议？如果结果不会改变建议，关键风险也已核实，就可以收尾。若仍有可能推翻结论的证据没拿到，预算却用完了，就明确标为未验证，说明还缺什么。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

### 010　LLM Runtime 与 Tool Runtime 各负责哪部分？

**简单 · AI 参考回答**　**如果按职责拆分，LLM Runtime 管模型推断，Tool Runtime 管工具执行，交界处是一条仍需校验的调用请求。**

以退款为例，模型侧组织上下文和工具定义，解析出“给订单 A 退款 100 元”。执行侧用已认证的身份核对订单归属、可退余额和审批状态，再调用支付接口，把回执交回模型。

这是逻辑分工，具体模块怎么划分因框架而异，可以在同一进程里，也可以把鉴权和执行放在独立网关。无论怎么部署，参数合法都不能代替业务授权。支付超时时要先凭业务单号查状态，不能让模型换个调用 ID 再退一次。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

### 129　工作流和 Agent 循环怎么分工？

**简单 · AI 参考回答**　**工作流规定必须经过哪些步骤，Agent 在授权范围内决定某一步具体怎么做。**

比如用户说“少收到一件货”。身份核验、退款额度和审批由工作流控制。调查环节可以让 Agent 先查包裹，再根据拆单情况决定查出库记录，还是请用户补充信息。它只能读数据，交回判断、证据和未确认项，不能直接退款。

我会把常见情况留给规则。如果第二个包裹明确还在运输，直接展示物流即可。只有记录矛盾、需要临时选择调查路径时，才值得多花几轮模型调用的时间和费用。到达调查上限仍缺证据，就转人工。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 203　为什么在 Plan 与 Execute 后再加 Replan？

**简单 · AI 参考回答**　**Replan 用执行中发现的新事实修正失效的计划，保留仍然有效的结果，只重做受影响的步骤。**

比如算各渠道净销售额，原计划按订单号关联退款表，取数后发现表里只有支付流水号。重试原查询解决不了问题，得先补订单与流水的映射，核对一单多笔支付的情况，再重算汇总。已经核验过的订单明细可以继续用。

我会在关键依赖失效或验收失败时才考虑重规划。临时网络抖动先有限重试。如果新计划和上次依赖同一份缺失数据，又没有新的获取途径，就停止循环并说明缺口。即使计划一直在变，也要限制总步数和耗时。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

### 215　Agentic Loop 中感知、规划、行动和记忆怎样连接？

**简单 · AI 参考回答**　**感知把外部反馈变成观察，记忆保存目标并用新观察更新任务状态，规划据此选择行动，行动产生下一轮反馈。**

比如服务报数据库连接超时。第一轮从故障容器测试目标端口，结果能连通。程序把地址、时间和结果写入任务状态，同时保留先前的超时记录。规划器看到这两条证据，就可以先查应用究竟卡在等待连接池分配，还是卡在建立网络连接。

假如刚才的端口测试也超时，下一步就更值得查网络路径和数据库监听状态。两条路径的差别来自记忆更新时保留了什么。一次连通只证明当时可达，不能把历史故障覆盖成“网络正常”。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 262　Workflow 与 LoopFlow 有什么差异？

**简单 · AI 参考回答**　**如果 LoopFlow 指循环工作流，区别就在于是否按反馈反复执行一组节点直到满足退出条件。**

先明确项目里 LoopFlow 的定义。若指基于反馈重复执行的流程，它需要循环状态、继续条件和预算。普通工作流也可含环，区别要看下一步由固定边、业务条件还是模型根据观察决定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 288　ReAct 与思维树的搜索方式有何区别？

**简单 · AI 参考回答**　**ReAct 通常沿一条轨迹边行动边修正，思维树会同时保留和比较多条候选推理路径。**

ReAct 通常沿当前轨迹行动，用环境反馈更新下一步。思维树会保留多个中间候选，评估后扩展或回溯。适合能低成本比较候选的规划问题。涉及真实写入时应先模拟分支，避免重复执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Tree of Thoughts · 分支搜索和回溯](https://arxiv.org/html/2305.10601v1)（正文选读）研究展示保留分支与回溯的搜索过程，适合可以比较候选的任务。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 361　规划层与模型层的边界在哪里？

**简单 · AI 参考回答**　**模型生成候选方案，规划层负责把方案变成依赖清楚、资源允许、可以验收的步骤。**

模型适合提出子目标、候选步骤和调整建议。规划层维护依赖、状态、预算及计划版本，并用程序核对动作是否合法。这样替换模型时仍能保留调度约束，模型输出也有可执行的校验标准。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Plan-and-Solve · 先规划后求解](https://arxiv.org/html/2305.04091v1)（正文选读）实验分析先规划对漏步和计算错误的影响，研究对象主要是推理题。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 459　用户意图超出预设范围，什么时候追问，什么时候兜底？

**简单 · AI 参考回答**　**能做但缺信息就追问，超出能力或权限边界就说明限制并给出可行出口。**

若已有能力可处理，只是对象或参数不清，就问一个能改变下一步选择的问题。超出服务范围、权限不足或无法安全执行时说明限制并提供可用渠道。不要强行把未知请求映射到最接近的写操作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Studio · 工作流和资源编排](https://github.com/coze-dev/coze-studio/blob/main/README.zh_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 460　规划器给执行器的任务消息应包含哪些内容？

**简单 · AI 参考回答**　**一条可执行的任务消息要让执行器知道做什么、依赖什么、允许做什么以及如何交付。**

消息应含任务 ID、目标、输入引用、依赖、允许的工具、截止时间和验收条件。执行者返回状态、产物和证据。重派时附上已完成动作与幂等标识，避免另一个执行者重复提交。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 661　输入数据都是真实的，模型为什么仍会总结错？

**简单 · AI 参考回答**　真实材料也可能被错误关联，例如把不同月份的数字相加、忽略例外条款，或漏看中间证据。让摘要中的关键结论对应来源，分开核对实体、时间和单位，数值计算交给确定性程序。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-2942999/)

### 662　约束 Agent 一次只执行一步，为什么能减少错误传播？

**简单 · AI 参考回答**　单步执行后可以立即检查新状态，在错误进入下一步前纠偏，尤其适合强依赖或高风险动作。代价是往返次数增加。互不依赖的只读调用仍可并行，汇总后再验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-2942999/)

### 733　RAG 和工具调用应该放在 Agent 哪一层？

**简单 · AI 参考回答**　每次都需要的资料可在调用模型前由应用检索。是否需要外部信息取决于观察时，把检索注册成工具供模型选择。真正的数据访问、权限过滤和结果大小控制放在执行层。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[Self-RAG · 按需检索与自评](https://arxiv.org/html/2310.11511v1)（正文选读）研究使用训练得到的反思标记，普通提示循环不能直接套用其效果。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[实在智能 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shizai-agent-first-round-2945407/)

### 741　故障排查分三层是否意味着每层都要调用模型？

**简单 · AI 参考回答**　三层是职责划分。模型可以把告警转成排查假设，日志查询、指标比较和依赖检查由程序执行，最后只对矛盾证据或复杂归因再调用模型。比较单次定位耗时和根因命中率判断是否值得拆层。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

<a name="medium"></a>

## 中等 · 12 题

### 008　Agent 在几条路径之间来回震荡，怎么处理？

**中等 · AI 参考回答**　对每一步记录节点、规范化参数和关键状态。重复走同一条边且没有新证据，才判断可能在振荡。先反馈失败原因并换策略，再限制重规划次数。正常轮询要有单独的截止时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

### 132　一个请求跨两种场景，怎样选择串行还是并行？

**中等 · AI 参考回答**　先找数据依赖和共享写入。查询两个独立订单可并行，先查订单再发起退款必须串行。并行分支各自返回状态和证据，由汇总节点决定部分失败是否还能继续，写操作需要幂等保护。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 133　Agent 路由选错了如何挽回？

**中等 · AI 参考回答**　下游先验证接收条件，例如订单查询必须有可识别的订单。条件不符时带原因退回，路由器可改派或针对缺失字段追问。保留已尝试路径并限制转派次数，避免两个节点反复退单。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 261　运行治理和编排引擎分别管什么？

**中等 · AI 参考回答**　编排引擎负责依赖、分支、并行与状态推进。运行治理横跨所有节点，统一处理预算、访问控制、超时和追踪。把治理放在执行入口可以让新节点继承相同限制，减少流程里的重复判断。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 264　动态路由模块可以拆成哪些部分？

**中等 · AI 参考回答**　可拆为输入标准化、候选能力匹配、选择策略和结果校验。先排除无权或不可用的能力，再根据意图和成本选路径。保留低置信澄清、执行失败回退以及每次选择的依据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 271　意图识别树如何设计？

**中等 · AI 参考回答**　从真实请求中归纳业务域，再细分动作与必填对象。例如先区分售前售后，再区分查进度和发起退款。每层给边界例子和未知出口，评估时既测各层混淆，也测最终动作是否正确。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[扣子 Coze Studio · 工作流和资源编排](https://github.com/coze-dev/coze-studio/blob/main/README.zh_CN.md)

[阳光保险 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sunshine-insurance-ai-app-first-round-2928627/)

### 358　长任务的拆分粒度怎样判断？

**中等 · AI 参考回答**　拆到每步都有明确输入、可检查输出，并且失败能独立重试。若两个步骤始终顺序执行又共享大量上下文，可合并。若单步跨多个外部副作用或耗时太长，优先在可验证边界设检查点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 359　中途发现最初计划错误，如何修正？

**中等 · AI 参考回答**　先暂停依赖错误前提的后续步骤，核对哪些结果仍有效，哪些动作已改变外部状态。把失败证据交给规划器产生局部修订，验证计划版本和预算后恢复。不能仅回滚内存就当成外部动作已撤销。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 453　问题复杂度交给模型判断还是单独写模块？

**中等 · AI 参考回答**　先用可解释规则处理明确请求，再用轻量分类器处理高频类型，难例才调用更强模型。以复杂任务被低估的损失和简单任务被高估的成本共同选阈值。模型路由研究可参考，业务难度仍需独立标注。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 510　能把意图识别做成 Skill 吗？

**中等 · AI 参考回答**　可把分类规则、边界示例和输出格式放进 Skill，让模型按需调用。若该分类决定必须执行的合规检查，则在工作流入口强制调用并校验结果，避免模型漏选技能导致权限规则失效。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[BOSS 直聘 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/boss-zhipin-agent-dev-944246887245271040/)

### 567　直接回答、普通 RAG 和 ReAct 怎样分流？

**中等 · AI 参考回答**　无需外部事实的改写可直接答，明确依赖资料的单点问题走一次检索，需要根据中间证据决定下一步的任务走循环。给每条路径设置升级条件，并按任务成功率、延迟和费用评估分流。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

### 977　最大重规划次数如何设定？

**中等 · AI 参考回答**　用历史失败任务回放，统计第几次重规划还能挽回多少任务，同时记录增加的时间、成本和重复动作。按业务风险设次数上限，另设全局截止时间。若计划没有新证据，可提前终止。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)

<a name="hard"></a>

## 困难 · 7 题

### 241　为什么要自研 Runtime 而不直接用框架？

**困难 · AI 参考回答**　先用真实任务测框架对流式回传、恢复、权限和观测的支持。若差距只是接入层，优先扩展适配器。只有核心执行语义长期不匹配，且能承担并发、恢复和版本迁移维护时，才考虑自研。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AgentBench · 交互环境中的智能体评估](https://arxiv.org/html/2308.03688v1)（正文选读）AgentBench 将交互失败与任务成功分开统计，重复输出是失败情形之一。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 360　动态重规划有哪些额外风险？

**困难 · AI 参考回答**　重规划会增加模型调用、放大路径波动，还可能重做已经完成的动作。记录计划版本和变更原因，冻结已确认的结果。比较多次运行的成功率、费用和重复操作次数，再决定允许多少次修订。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 454　如何把自由度高的 ReAct 变成可控的线上服务？

**困难 · AI 参考回答**　将模型可见的工具限制在当前权限和任务范围内。执行前校验参数与预算，执行后检查回执，给循环设置最大步数和超时。线上监测重复动作、状态变化与任务达成率，异常时能暂停并交接。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 509　层级路由怎么防止第一层选错后越走越偏？

**困难 · AI 参考回答**　第一层保留少量备选类别，让下一层校验必需字段和适用条件。第一选择失败后允许有限回退，多个候选会导致不同业务动作时先澄清。按最终执行错误回溯到首次误分节点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[BOSS 直聘 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/boss-zhipin-agent-dev-944246887245271040/)

### 602　假如模型能力强十倍，原有 Agent 架构还能保留什么？

**困难 · AI 参考回答**　更强模型可能减少提示补丁、重复反思和复杂路由，但外部身份、权限、状态持久化、审计和验收仍由系统负责。逐项移除旧组件做对照，确认提升稳定后再简化架构。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E9%80%9A%E7%94%A8-agent-three-rounds-963452523304456192/)

### 742　Planner 如何在看不到执行细节时制定可行计划？

**困难 · AI 参考回答**　给规划器一份经过授权的能力目录，说明每项动作的输入、结果、前置条件和副作用。提交计划前检查所需字段能否由已有输入或前序步骤提供。执行器返回能力缺口时再调整计划。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 976　重规划时怎样避免计划来回抖动？

**困难 · AI 参考回答**　保存当前计划、失败原因和已试过的替代路径。只有前提失效或收到新证据才允许修改，比较新旧计划的实质差异。重复得到相同失败时停止，转为请求澄清或人工接管。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)
