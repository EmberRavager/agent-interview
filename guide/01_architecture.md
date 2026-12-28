# Agent 架构与推理 · 38 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 19 题](#easy) → [中等 · 12 题](#medium) → [困难 · 7 题](#hard)

<a name="easy"></a>

## 简单 · 19 题

### 002　Agent 和一次普通的大模型调用有什么区别？

**简单 · AI 参考回答**　**一次模型调用完成一次推断，Agent 则围绕一个目标，让模型根据执行结果持续决定下一步做什么，直到任务完成或触发停止条件。**

拿修 Bug 来说，单次调用可以给出补丁，也可以提出“运行测试”的请求。真正执行测试的是外层程序，也就是 Harness。它把报错和当前代码状态交回模型，模型才有机会判断该改代码、检查环境，还是向用户确认需求。

怎么区分 Agent 和带分支的工作流？看测试失败后谁选排查路径。如果程序规定失败就重试三次，路径仍由代码决定。如果模型读到“连接被拒绝”，决定先查测试依赖有没有启动，模型就承担了这一步决策。程序仍负责限制它能做什么、最多尝试多久。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

### 003　ReAct 的三个环节在代码里分别传什么？

**简单 · AI 参考回答**　**在 ReAct 循环里，推理阶段把目标和历史观察交给模型，行动阶段把工具名和参数交给执行器，观察阶段再把执行结果交回模型。**

比如用户问“订单 A17 怎么还没到”。模型根据目标和已有信息判断缺少物流记录，发出查物流的请求 get_shipping(order_id="A17")，调用编号为 c1。程序校验后执行，把结果“尚未揽收”连同 c1 返回。

这里最容易写错的是观察环节。如果接口超时，模型得到的应该是“查询超时”，不能填成“尚未揽收”。前者需要补查，后者才有依据解释物流状态。工程上保留调用与结果就能支持下一轮决策，无需把模型的私有推理过程存进消息。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 004　ReAct 和先规划再执行各适合什么任务？

**简单 · AI 参考回答**　**决定用 ReAct 还是先规划再执行，主要看执行前能确定多少步骤，以及新信息会在多大程度上改变后续路径。**

比如排查接口变慢，先看一条慢请求的调用链。如果时间花在排队上，就查连接池。如果慢在模型首个字返回之前，就进一步拆分模型侧排队和输入处理耗时。每一步观察都在改变下一步要查什么，适合 ReAct。

做跨地区月报时，统计口径、数据依赖和交付物通常已知。先列出各地区取数、校验、汇总的依赖关系，独立取数就能并行，也不容易漏掉地区。只有某个地区的数据异常时，再让 Agent 逐步排查。这样既保留计划的可检查性，也少了逐步决策的等待。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Plan-and-Solve · 先规划后求解](https://arxiv.org/html/2305.04091v1)（正文选读）实验分析先规划对漏步和计算错误的影响，研究对象主要是推理题。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

### 005　Planner、Executor 和 Checker 在循环里怎样分工？

**简单 · AI 参考回答**　**Planner 把目标拆成可验收的步骤，Executor 执行并返回证据，Checker 对照验收条件判断是否通过，失败时指出哪一项不符。**

假设要导出上月全部已付款订单。Planner 先明确时区、付款时间范围和必需字段，Executor 查询并生成文件，返回文件位置和数据快照标识。Checker 再读回文件，对照同一快照中符合条件的订单明细，检查漏单、重复和金额差异。只看行数可能漏掉“一单重复、一单缺失”的情况。

检查结果决定循环往哪走。文件损坏就重新导出，误用了下单时间就改计划，全部通过才交付。这三个角色可以由同一程序实现，能用代码精确核对的条件，我会直接写成断言。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

### 006　上一轮执行结果怎样传给下一轮？

**简单 · AI 参考回答**　**上一轮的结果要先写入任务状态，再由程序把本轮需要的部分放进模型输入，模型才知道刚才发生了什么。**

以并行查两张订单为例，模型先发出两条工具调用，c1 查 A 单，c2 查 B 单。即使 B 单先返回，程序也要用调用 ID 把结果配回原请求，再按模型接口要求把调用消息和对应结果一起传回。订单号标识业务对象，调用 ID 区分每一次查询，同一订单重查时尤其重要。

如果工具返回一万行明细，我会把原始结果单独保存，下一轮只传统计口径、关键数字、异常样本和可回查的引用。这样模型既能继续判断，也能在需要时查原始证据。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

### 007　Agent 怎么判断分析已经结束？

**简单 · AI 参考回答**　**判断分析能否结束，要看现有证据是否足以回答用户提出的问题，同时把“分析完成”和“资源耗尽被迫停止”分开。**

比如用户问“接口慢在哪”，调用链显示总耗时 3 秒，其中 2.8 秒在等数据库连接，定位到这一步就能回答。但如果问“为什么突然变慢”，还得查连接为什么迟迟不释放。我会把持有连接的请求和慢查询对上，再在相同负载下回放，看看优化查询后排队时间是否随之下降。

我会让模型提出结论和依据，程序检查必要证据是否齐全。步数用完或反复查询都没有新信息时也该停，但只能报告已确认的现象、未验证的原因和还缺什么证据。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

### 010　LLM Runtime 与 Tool Runtime 各负责哪部分？

**简单 · AI 参考回答**　**LLM Runtime 管理一次模型推断，Tool Runtime 管理一次真实操作，两者的交界是一条待校验的工具调用请求。**

以退款为例，模型侧把上下文和可用工具定义发给模型，解析出“给订单 A 退款 100 元”的请求。工具侧用已认证的用户身份检查订单归属、可退余额和审批状态，校验通过后才调用支付接口，并把回执交回模型侧。

这条边界在超时时最重要。模型生成了合法参数，不能证明退款获批。支付接口超时，也不能证明退款失败。工具侧应按退款业务单号查状态，确认接口支持幂等后，才考虑用原幂等键重试。工具调用 ID 用于配对消息，不能天然防止重复退款。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

### 129　工作流和 Agent 循环怎么分工？

**简单 · AI 参考回答**　**工作流负责规定必须经过哪些步骤，Agent 负责在授权范围内决定某一步具体怎么做。**

比如处理退款申请，身份核验、退款额度校验和审批都由工作流强制执行。遇到用户说“少收了一件货”，情况可能是拆单发货，也可能是仓库漏发。Agent 可以先查包裹，再根据结果决定查出库明细还是请用户补充信息。

我会把调查限定为只读，要求返回判断、证据和未确认项。工作流根据这些结果执行规则校验，证据不足就转人工。即使模型判断应该退款，它也没有直接划款的权限。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 203　为什么在 Plan 与 Execute 后再加 Replan？

**简单 · AI 参考回答**　**Replan 解决的是执行中发现原计划的前提不成立时，如何保留已有成果并重新安排剩下的工作。**

比如计划先按订单号关联退款表，再汇总各渠道净销售额。取数后才发现退款表只有支付流水号。反复跑原查询不会补出关联键，这时要改计划，先取订单与支付流水的映射，核对一单多笔支付的情况，再重新计算受影响的汇总。已经校验过的订单明细仍可复用。

我会先区分失败原因。临时网络抖动可以重试，依赖关系变化就需要重排。如果缺少读取映射表的权限，就暂停申请授权。重新规划也必须遵守原来的权限和业务口径。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

### 215　Agentic Loop 中感知、规划、行动和记忆怎样连接？

**简单 · AI 参考回答**　**感知获取新事实，记忆保留目标和已经验证过的信息，规划结合两者选择行动，行动的结果又成为下一轮感知的输入。**

比如排查服务连不上数据库。第一轮看到“连接超时”，Agent 决定从出问题的容器测试目标端口，结果能连通。它把测试时间、目标地址和结果记入任务状态。下一轮再看到同样的超时，就有理由先查应用是在等连接池分配连接，还是已经在尝试建立网络连接。

记忆的价值在于改变下一步判断。刚才能连通只说明那个时刻、那条路径可用，不能排除间歇性网络故障。所以要保留带时间和范围的观察，不能简单记成“网络正常”。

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
