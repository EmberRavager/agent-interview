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

**简单 · AI 参考回答**　**如果项目里的 LoopFlow 指循环工作流，它是 Workflow 的一种，额外要说明每轮更新什么、何时退出。**

例如文件转换可以按解析、转换、保存执行一次。若要反复压缩图片直到满足大小限制，就要把当前大小、质量参数和最好结果带入下一轮。

如果质量已经降到底线仍然超限，就返回未达标。这个循环完全可以由代码控制，有循环本身不能证明模型在自主决策。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 288　ReAct 与思维树的搜索方式有何区别？

**简单 · AI 参考回答**　**ReAct 通常沿当前路径行动，用环境反馈决定下一步，思维树会生成多个中间方案，评估后选择扩展或回溯。**

查航班时，ReAct 可以先查直飞，发现满座再查中转。思维树可以同时保留直飞、中转和改期方案，按时间、费用和可行性筛掉较差分支。

分支越多，评估成本越高。候选路线可以模拟比较，真实购票只能在选定并获授权后执行。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Tree of Thoughts · 分支搜索和回溯](https://arxiv.org/html/2305.10601v1)（正文选读）研究展示保留分支与回溯的搜索过程，适合可以比较候选的任务。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 361　规划层与模型层的边界在哪里？

**简单 · AI 参考回答**　**模型负责提出候选步骤，规划层负责判断这些步骤能否组成合法、可执行的计划。**

比如模型建议先发货再查库存。规划层根据业务依赖发现发货必须有库存预留凭证，就拒绝这份计划并返回缺失条件，要求修订。

模型可以参与规划，但权限、预算和依赖校验应由程序强制执行。换模型后，这些约束仍然生效。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Plan-and-Solve · 先规划后求解](https://arxiv.org/html/2305.04091v1)（正文选读）实验分析先规划对漏步和计算错误的影响，研究对象主要是推理题。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 459　用户意图超出预设范围，什么时候追问，什么时候兜底？

**简单 · AI 参考回答**　**如果用户补充一个信息就能继续，我会追问。如果补齐所有参数仍做不了，就直接说明限制和可行渠道。**

例如“帮我改地址”对应两笔未发货订单，问要改哪一笔即可。若包裹已交给承运商，系统又没有拦截能力，继续索取完整新地址只会多收集个人信息。

这时可以提供承运商的改址渠道。权限不足也不能靠用户在聊天里说一句“我同意”来绕过。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Studio · 工作流和资源编排](https://github.com/coze-dev/coze-studio/blob/main/README.zh_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 460　规划器给执行器的任务消息应包含哪些内容？

**简单 · AI 参考回答**　**规划器传的是一份可验收的任务说明，至少要交代目标、输入、执行边界和完成条件。**

比如“导出上月订单”要附任务 ID、时区、数据快照、允许读取的范围、依赖步骤、截止时间和产物位置。验收时要求执行器返回文件引用、行数和核对结果。

任务重新分派时要附上已完成动作与业务幂等键。授权范围仍由服务端重新核验，不能因为消息里写了允许就直接放行。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 661　输入数据都是真实的，模型为什么仍会总结错？

**简单 · AI 参考回答**　**输入真实只保证单条事实可靠，模型把事实关联、计算或概括成结论时仍可能出错。**

比如一份表说本月有 100 个下单用户，另一份说 30 个退款用户。直接得出退款率 30% 可能是错的，因为退款的人里可能包含上月下单的用户。

先对齐统计对象、时间范围和分母，由程序按用户集合计算，再让模型解释结果。复核时要查结论是否由证据推出，不能只查数字有没有在原文出现。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-2942999/)

### 662　约束 Agent 一次只执行一步，为什么能减少错误传播？

**简单 · AI 参考回答**　**单步执行在相邻动作之间增加了检查机会，前一步的错误就不必一路传到最后。**

比如先匹配客户，再生成合同并发送。若匹配出两家同名公司，程序应在生成合同前暂停确认。一次排好并立即执行全部动作，就可能把合同发错人。

真正起作用的是每一步之后的校验。如果没有校验，只是拆成多次调用，仍会犯同样的错。互不依赖的只读查询可以并行。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-2942999/)

### 733　RAG 和工具调用应该放在 Agent 哪一层？

**简单 · AI 参考回答**　**检索放在哪一层取决于谁决定何时查，访问数据的权限则必须在实际执行处落实。**

产品问答每次都要引用手册，可以由应用先检索再把证据交给模型。排查订单异常时，只有发现特定错误才要查政策，就把检索包装成可选择的工具。

RAG 可以使用工具完成。无论由谁触发，检索服务都要按身份过滤文档、保留版本和出处，并限制返回量。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[Self-RAG · 按需检索与自评](https://arxiv.org/html/2310.11511v1)（正文选读）研究使用训练得到的反思标记，普通提示循环不能直接套用其效果。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[实在智能 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shizai-agent-first-round-2945407/)

### 741　故障排查分三层是否意味着每层都要调用模型？

**简单 · AI 参考回答**　**排障分层是在划分责任，只有需要解释歧义或选择新假设的环节才值得调用模型。**

比如服务延迟告警，程序先按调用链定位慢节点，再查询对应时段的连接池和数据库指标。若连接池已耗尽且有明确处置规则，可以直接进入标准流程。

如果指标相互矛盾，再让模型提出可验证的假设并选择补查项。用历史故障比较定位准确率和耗时，判断额外调用是否值得。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

<a name="medium"></a>

## 中等 · 12 题

### 008　Agent 在几条路径之间来回震荡，怎么处理？

**中等 · AI 参考回答**　**判断 Agent 是否在原地打转，关键看它重复动作时有没有获得新证据或推进任务。**

比如先查订单、再查物流，接着又用同样的参数查同一张订单。程序可以比较最近几轮的工具名、规范化参数和关键业务状态。若物流单号一直缺失，就直接指出缺口，要求换数据源或向用户确认。

轮询异步任务也会重复请求。只要还在约定的等待期内，就按间隔轮询。超过截止时间或重规划次数上限再停止，并保留已查到的结果。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

### 132　一个请求跨两种场景，怎样选择串行还是并行？

**中等 · AI 参考回答**　**能否并行取决于数据依赖和写入冲突，同一句话里有两个意图并不代表可以同时执行。**

“查订单物流，顺便查积分余额”可以并发读取，两项都拿到后再汇总。“取消订单并告诉我退了多少积分”得等取消结果，否则读到的可能是旧余额。

我会再检查失败语义。物流查询失败仍可返回余额，取消结果未知时却不能把预计返还说成已经到账。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 133　Agent 路由选错了如何挽回？

**中等 · AI 参考回答**　**路由选错后，先阻止错误分支产生副作用，再带着拒绝原因重新选择。**

用户说“这笔钱还没到”，路由器可能分到催付款。下游一查发现订单已退款，就应返回状态冲突，让上游带着退款单号改查退款进度，而非继续发催款消息。

限制改派次数，仍有歧义就追问。若前一步可能已经发出通知，先查回执，避免换个分支再发一次。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 261　运行治理和编排引擎分别管什么？

**中等 · AI 参考回答**　**编排引擎决定下一步执行哪个节点，运行治理决定这一步现在能不能执行、能用多少资源。**

生成报告时，编排器让取数和取素材并行，等两者完成再汇总。若租户的查询额度用完，治理模块拒绝继续取数，返回原因和可重试时间。

接下来等待、交付部分结果还是终止，由编排规则决定。治理要覆盖所有调用入口，否则切换分支就可能绕过限制。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 264　动态路由模块可以拆成哪些部分？

**中等 · AI 参考回答**　**动态路由要先找出可用能力，再从中选择，最后验证下游是否真的能接这个任务。**

比如“帮我查上次那笔退款”。先用对话补全订单线索，按租户权限筛掉不可用工具，再在订单查询和退款查询之间选择。命中退款查询后还要验证订单归属和退款记录。

多个订单都符合时应追问。记录候选、选择和下游拒绝原因，才能区分正确能力根本没入选，还是入选后选错了。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 271　意图识别树如何设计？

**中等 · AI 参考回答**　**意图树的每一次分叉都应该改变后续处理方式，层级越深越要防止上游误判。**

我会从真实请求归纳业务对象和动作。比如“查退款进度”和“申请退款”都属于售后，但前者只读，后者涉及写入和确认。订单号是参数，不需要为每张订单建一条分支。

拿“退款怎么办”这类模糊表达做测试。若无法确定动作，就先澄清，尤其要单独统计把查询误判成写入的比例。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[扣子 Coze Studio · 工作流和资源编排](https://github.com/coze-dev/coze-studio/blob/main/README.zh_CN.md)

[阳光保险 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sunshine-insurance-ai-app-first-round-2928627/)

### 358　长任务的拆分粒度怎样判断？

**中等 · AI 参考回答**　**一个合适的任务单元应当能独立验收、独立恢复，重做它不会牵连已经完成的工作。**

比如导出百万条订单，把每条记录都交给调度器会产生大量开销，整批只做一次又会让末尾失败时全部重来。可以按稳定的主键区间切分，记录快照、范围和各分片校验值。

用实际的失败重算时间和调度开销调整分片大小。遇到发款等不可逆操作，还要单独划出确认与对账步骤。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 359　中途发现最初计划错误，如何修正？

**中等 · AI 参考回答**　**发现计划有误，先找出哪条假设失效，再沿依赖关系确定哪些结果要作废。**

比如月报误用了下单时间。包含付款时间的原始明细仍可复用，筛选、分组和图表必须重算。先暂停依赖旧汇总的发送步骤，给修订计划分配新版本，防止迟到的旧结果覆盖它。

如果报告已经发出，重算不会撤回旧邮件。需要查清收件范围，再按业务流程更正。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 453　问题复杂度交给模型判断还是单独写模块？

**中等 · AI 参考回答**　**我会把复杂度判断做成可独立评测的路由模块，模型只是其中一种判断手段。**

查已知订单可以用规则直达。比较多个订单并解释费用差异，需要跨记录取证，可以让分类模型判断是否升级。短短一句“全部退掉”风险很高，不能按字数判成简单请求。

用同一批请求比较误分流造成的失败、额外等待和费用。权限与确认要求单独按风险执行，不能让复杂度分数替代。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 510　能把意图识别做成 Skill 吗？

**中等 · AI 参考回答**　**可以把意图识别做成 Skill，适合复用分类规则、边界样例和输出格式，最终路由和授权仍由程序控制。**

比如售后 Skill 区分咨询退款、申请退款和查询进度，返回意图、订单线索及缺失信息。遇到“怎么还没退”应查进度，不能仅凭一个“退”字触发退款。

若意图种类很少且规则稳定，直接用代码更省。引入 Skill 后要用易混样本检查误触发率和额外延迟。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[BOSS 直聘 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/boss-zhipin-agent-dev-944246887245271040/)

### 567　直接回答、普通 RAG 和 ReAct 怎样分流？

**中等 · AI 参考回答**　**信息已给全可直接答，一次取证够用就走普通 RAG，需要动态补查才用 ReAct。**

把用户给的退货条款改写成白话，可以直接做。问最新退货期限，要检索生效版本。问某笔订单为何被拒，则可能要先查订单，再决定核对签收日期还是商品例外条款。

如果补查路径固定，代码串联接口就够了。能预先确定的步骤越多，越没必要让模型反复选工具。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

### 977　最大重规划次数如何设定？

**中等 · AI 参考回答**　**重规划上限应由每多一次能救回多少任务、又增加多少成本和风险来决定。**

假设 100 个首次失败的任务中，第一次重规划救回 30 个，第二次重规划再救回 8 个，第三次只多 1 个。若第三次会让大批请求超过响应时限，在线任务就可以先把上限定为两次。

这些数字只是示例。实际要按任务类型回放，统计每轮增量成功数、尾延迟和费用。对于权限不足等无法靠重排解决的问题，第一轮就应该停。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)

<a name="hard"></a>

## 困难 · 7 题

### 241　为什么要自研 Runtime 而不直接用框架？

**困难 · AI 参考回答**　**我会先用框架做基线，只有关键业务约束无法通过稳定扩展点实现，才考虑自研对应的运行时能力。**

比如退款任务在进程重启后需要恢复。我会在支付成功、回执落库前强制中断，验证重启后能否查账并继续。如果缺口只是工具没有幂等能力，换框架也解决不了，应该先改工具。

若框架无法暴露所需的暂停、恢复或审计边界，再考虑自建那部分，同时把升级、兼容和故障值班的长期成本算进去。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AgentBench · 交互环境中的智能体评估](https://arxiv.org/html/2308.03688v1)（正文选读）AgentBench 将交互失败与任务成功分开统计，重复输出是失败情形之一。
- 国内开发实践　[字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 360　动态重规划有哪些额外风险？

**困难 · AI 参考回答**　**动态重规划最危险的是新计划与真实执行状态脱节，可能重复写入、漏掉约束，甚至在两个方案间反复切换。**

发货接口超时后，规划器若直接换一家承运商下单，原订单也可能随后成功。重排前应先查承运商回执，把已完成、未执行和结果未知的动作分开。

固定原目标和授权，保留计划版本与失败原因。用总耗时和重排次数兜底，评估时还要看额外救回的任务是否值得这些开销。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 454　如何把自由度高的 ReAct 变成可控的线上服务？

**困难 · AI 参考回答**　**上线 ReAct 的关键是让模型能选择行动，同时让每次行动都受程序约束、留下证据并且可以停止。**

例如售后助手可以自由选择先查物流还是先查退款记录。工具层按登录身份限制订单范围，退款前再校验金额、授权和幂等键。工具返回的数据只能作为观察，不能扩大权限。

每轮记录所选工具、脱敏参数和结果。连续没有进展或超出时间预算就暂停，向人工交接已确认事实和未完成动作。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 509　层级路由怎么防止第一层选错后越走越偏？

**困难 · AI 参考回答**　**第一层路由要允许被下游纠正，尤其不能让一次低置信度选择永久排除正确分支。**

“我还没收到”可能指商品，也可能指退款。保留两个候选，让下游结合订单和退款状态检查适用条件。若订单已退、退款处理中，就优先查到账时间。

两个解释都成立时直接问用户。单独看正确分支进入候选的比例和最终选对的比例，可以区分问题出在第一层还是后续判断。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1)（正文选读）研究按问题复杂度选择不同检索路径，线上路由仍需独立验证。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[BOSS 直聘 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/boss-zhipin-agent-dev-944246887245271040/)

### 602　假如模型能力强十倍，原有 Agent 架构还能保留什么？

**困难 · AI 参考回答**　**模型变强后，我会优先删掉为弥补推理缺陷而加的步骤，保留保护真实业务状态的控制。**

比如原来要三个模型轮流检查参数，新模型若能在相同测试集上稳定生成正确调用，可以逐个撤掉检查轮次。但即使它从不填错金额，支付服务仍可能超时，用户权限也可能刚被撤销。

我会做逐项移除实验，对比完成率、异常恢复、成本和延迟。鉴权、幂等、审计与验收仍由系统负责。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E9%80%9A%E7%94%A8-agent-three-rounds-963452523304456192/)

### 742　Planner 如何在看不到执行细节时制定可行计划？

**困难 · AI 参考回答**　**规划器不必看到工具内部代码，但必须知道工具能做什么、执行前需要什么、完成后保证什么。**

例如发货工具要求库存预留 ID，预留工具需要商品和数量。规划器读到这两个契约，就能排出先预留再发货的依赖，并预留缺货分支。

能力目录可能过期，库存也会变化。执行器要在调用前复核真实条件，失败时返回具体缺口，让规划器只改受影响部分。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 976　重规划时怎样避免计划来回抖动？

**困难 · AI 参考回答**　**要防止计划来回切换，先要求每次改计划都有新的依据，再比较切换收益和已经付出的成本。**

例如两条检索线路延迟交替领先几十毫秒，按单次读数选最快就会频繁切换。可以看最近一段时间的表现，只有优势持续且足以抵消切换开销才换。

记录已试路径和失败条件。权限失效等硬约束要立即停止旧路径，不能等观察期结束。没有新证据又回到旧计划时就退出循环。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)
