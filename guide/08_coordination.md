# 多智能体协作 · 32 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 5 题](#easy) → [中等 · 15 题](#medium) → [困难 · 12 题](#hard)

<a name="easy"></a>

## 简单 · 5 题

### 130　中心调度 Agent 怎样界定子任务的职责？

**简单 · AI 参考回答**　**子任务应当能独立验收，尤其要说清它能查什么、能改什么、交付什么。**

给每个子任务写明要回答的问题、数据范围、可用工具、输出格式和停止条件。比如两人分别查价格与库存，协调者按商品编号合并并判断能否承诺交期。对子任务给出明确的排除项，减少重复搜索。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 131　多 Agent 常见协作模式有哪些？

**简单 · AI 参考回答**　**常见模式有串行、并行、中心调度和交接，选择取决于任务依赖和决策权归属。**

固定步骤用串行流水线，独立取证用并行分支，任务数量随输入变化时由协调者动态分派。客服可把会话转给专员，写作可让评审给出修改意见。交接前要定义谁能结束流程。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 351　Coordinator 与角色分工模式有何区别？

**简单 · AI 参考回答**　**Coordinator 描述谁分派和汇总任务，角色分工描述谁擅长做什么，两者可以同时使用。**

Coordinator 决定下一步派给谁、何时收齐结果。角色分工规定各自负责什么、能用哪些工具。两者可以同时存在，例如调度器把任务派给研究员和审稿人，也可以让两个角色按固定顺序执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[Multi-Agent Design · 提示与协作拓扑](https://arxiv.org/html/2502.02533v1)（正文选读）研究同时考察提示与拓扑，比较分工方式时应控制其他配置。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 363　模型输出不稳定时哪些情况必须转人工？

**简单 · AI 参考回答**　**高风险操作缺少确定授权、关键证据相互冲突或无法自动验证时，应暂停并转人工。**

涉及资金、删除、权限变更时，若身份、金额或用户意图仍有冲突，就在执行前暂停。给审核人展示原始证据和拟执行参数。恢复时核对审批对应的参数版本，参数变化要重新审批。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-agent-second-round-945724923471761408/)

### 927　Critic 判定执行结果不合格，应该怎样反馈？

**简单 · AI 参考回答**　把评价写成可复现的失败项，例如“要求保留三位小数，样例输出只有两位”，附输入、预期和实际结果。执行者只修失败项，再跑原样例和回归集。相同问题反复出现时停止循环并升级处理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

<a name="medium"></a>

## 中等 · 15 题

### 021　主 Agent 给子 Agent 传上下文，摘要丢字段怎么办？

**中等 · AI 参考回答**　订单号、币种、授权范围这类必填项单独传，摘要只交代背景。子任务启动前校验字段和版本，缺值时按引用回查原记录。测试时把关键字段放到长对话中间，检查交接前后是否一致。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI Agents SDK · 转交与输入过滤](https://openai.github.io/openai-agents-python/handoffs/)
- 开源实现　[OpenAI Agents SDK · HandoffInputData 和 input_filter](https://github.com/openai/openai-agents-python/blob/main/src/agents/handoffs/__init__.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

### 071　多 Agent 并行时会争哪些资源，如何隔离？

**中等 · AI 参考回答**　先区分容量争用和写冲突。模型配额按租户限流，连接池给交互请求预留容量，文件按任务分工作区。同一订单的变更按订单号串行化。观察排队时间和限流率再调并发。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[Kubernetes client-go · workqueue.Get 和 Done](https://github.com/kubernetes/client-go/blob/master/util/workqueue/queue.go)
- 论文与评测　[Borg · 集群调度与资源利用](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/)（摘要）研究讨论准入控制和资源调度，智能体服务还需按实际负载设预算。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 072　多个 Agent 的上下文和状态该共享还是通过消息传递？

**中等 · AI 参考回答**　大文件存一份，消息传地址和版本。跨角色交接只发目标、输入引用和验收条件。共享状态里，证据列表可按来源去重合并，最终决策指定一个写入者，避免两条分支互相覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 073　多个 Agent 同时修改同一文件，如何避免冲突？

**中等 · AI 参考回答**　每个任务从同一基线创建独立分支和 worktree，分别提交补丁。集成时逐个合并，冲突交给文件负责人。即使文本能自动合并，也要跑联合测试，例如一方改函数签名，另一方新增了旧签名调用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git · 多工作树和分支](https://git-scm.com/docs/git-worktree)
- 开源实现　[Git · add_worktree](https://github.com/git/git/blob/master/builtin/worktree.c)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 075　子 Agent 怎样把任务进度和结果交给中心调度器？

**中等 · AI 参考回答**　心跳说明任务还活着，进度事件记录已完成的分片和序号，最终回执携带产物地址及校验值。调度器按任务和尝试编号去重，落库后再释放后继任务，防止迟到的心跳把已完成状态改回运行中。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Temporal · Activity 执行超时与重试](https://docs.temporal.io/activity-execution)
- 开源实现　[Temporal Python · 活动取消和心跳](https://github.com/temporalio/sdk-python/blob/main/temporalio/worker/_activity.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 238　调度模型虚构不存在的能力怎么处理？

**中等 · AI 参考回答**　调度器从当前身份可用的工具清单里选名称，执行前再校验名称、参数和权限。若只支持查余额却规划了退款，拒绝调用并返回能力缺口。允许重新规划一次，仍缺能力就交给有权限的人。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-test-development-second-round-2915577/)

### 292　子 Agent 的工具和消息权限如何隔离？

**中等 · AI 参考回答**　子任务按角色分配工具白名单和短期凭证，服务端再次校验租户与资源范围。交接过滤器只保留必要消息，日志也要脱敏。用越权读另一客户订单的用例检查工具端是否会拒绝。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI Agents SDK · 转交与输入过滤](https://openai.github.io/openai-agents-python/handoffs/)
- 开源实现　[OpenAI Agents SDK · HandoffInputData 和 input_filter](https://github.com/openai/openai-agents-python/blob/main/src/agents/handoffs/__init__.py)
- 论文与评测　[MCP 安全风险研究](https://arxiv.org/html/2504.03767v2)（正文选读）研究揭示跨服务工具接入的信任风险，具体授权机制需按部署验证。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 352　Coordinator 和自组织 Swarm 如何取舍？

**中等 · AI 参考回答**　需要全局预算、统一验收或跨分支汇总时用中心调度。下一位处理者由当前对话自然决定时，可以让专员直接转交。给转交设置次数上限和兜底负责人，跟踪绕圈率和一次解决率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI Agents SDK · 转交与输入过滤](https://openai.github.io/openai-agents-python/handoffs/)
- 开源实现　[OpenAI Swarm · 任务转交与最大轮数](https://github.com/openai/swarm/blob/main/swarm/core.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 356　如何评估子任务之间的耦合度？

**中等 · AI 参考回答**　用依赖图统计跨任务传输的数据量、等待时间和返工次数。再替换一个分支的输出，观察需要重跑多少下游节点。若两个角色频繁互问细节，拆分的通信成本可能已超过并行节省的时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 601　多个 Agent 不断互相复述、无人收尾怎么办？

**中等 · AI 参考回答**　每轮必须新增证据、改变任务状态或明确结束。调度器记录最近的角色转交和未解决事项，连续几轮无进展就停止互传。指定一个收尾者，达到预算时汇报已有结果、缺口和需要用户补充的信息。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[OpenAI Swarm · 任务转交与最大轮数](https://github.com/openai/swarm/blob/main/swarm/core.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E9%80%9A%E7%94%A8-agent-three-rounds-963452523304456192/)

### 830　多 Agent 写长文档如何防止各章节互相矛盾？

**中等 · AI 参考回答**　开写前共用一份带版本的提纲、术语表和关键数字清单。章节完成后提取实体、时间和数字做跨章比对，例如检查年收入是否等于各季之和。发现矛盾先修正事实表，再重写受影响段落。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

### 885　售前、订单和售后 Agent 之间怎么转交客服请求？

**中等 · AI 参考回答**　售前确认购买意图后转订单专员，已购买的退换请求转售后。交接携带已核实身份的引用、订单号、诉求和已做操作，接收方重新检查权限。确认接收后再切换负责人，交接失败由原专员继续跟进。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI Agents SDK · 转交与输入过滤](https://openai.github.io/openai-agents-python/handoffs/)
- 开源实现　[OpenAI Agents SDK · HandoffInputData 和 input_filter](https://github.com/openai/openai-agents-python/blob/main/src/agents/handoffs/__init__.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

### 916　多 Agent 通信如何选择共享内存或消息队列？

**中等 · AI 参考回答**　同进程、低延迟协作可用内存队列传递结果，进程退出后要能重建。跨机器且要求故障恢复时用持久消息队列，约定确认时机和重复消费处理。大对象放存储，消息只带位置、版本和任务号。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python asyncio · 队列与等待](https://docs.python.org/3/library/asyncio-queue.html)
- 开源实现　[Kubernetes client-go · workqueue.Get 和 Done](https://github.com/kubernetes/client-go/blob/master/util/workqueue/queue.go)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[Apache RocketMQ · 事务消息与回查](https://rocketmq.apache.org/zh/docs/featureBehavior/04transactionmessage/)

[月之暗面 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/yuezhianmian-agent-application-development-938540926761172992/)

### 917　并行 Agent 会争抢哪些资源，怎样隔离？

**中等 · AI 参考回答**　例如十个编码任务同时安装依赖，可能打满磁盘、争用端口并耗尽模型额度。按任务隔离目录和端口，给容器设资源上限，全局控制请求并发。取消后确认子进程退出并回收配额。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[CPython · Task.cancel 及其取消请求](https://github.com/python/cpython/blob/main/Lib/asyncio/tasks.py)
- 论文与评测　[Borg · 集群调度与资源利用](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/)（摘要）研究讨论准入控制和资源调度，智能体服务还需按实际负载设预算。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[月之暗面 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/yuezhianmian-agent-application-development-938540926761172992/)

### 999　怎样让子 Agent 在执行中使用主 Agent 的部分上下文？

**中等 · AI 参考回答**　主任务按需映射少量字段给子图，例如只传目标、文档片段和只读查询权限。启动时的消息快照不会自动跟随主对话更新。若执行中需要新信息，让子任务按授权引用读取指定版本并记录来源。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 父子图的状态映射](https://docs.langchain.com/oss/python/langgraph/use-subgraphs)
- 开源实现　[OpenAI Agents SDK · HandoffInputData 和 input_filter](https://github.com/openai/openai-agents-python/blob/main/src/agents/handoffs/__init__.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[杭州微链 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/weilian-ai-application-development-2915481/)

<a name="hard"></a>

## 困难 · 12 题

### 001　风控归因为什么拆成三级 Agent？单层做不到吗？

**困难 · AI 参考回答**　如果三级分别负责定位异常指标、按维度下钻、核对原始证据，每层都有可验收的产物，就值得试。用同一批已知根因的案例和单 Agent 对照，看定位准确率、证据覆盖率、耗时和成本，收益小就合并。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[Multi-Agent Design · 提示与协作拓扑](https://arxiv.org/html/2502.02533v1)（正文选读）研究同时考察提示与拓扑，比较分工方式时应控制其他配置。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

### 050　多个 Agent 有分布式锁，为什么还能写错任务状态？

**困难 · AI 参考回答**　锁过期后旧进程可能恢复，拿着过时结果继续提交。每次接管分配递增代次，让存储端在更新时同时检查代次、状态和版本。更新行数为零就重新读取，禁止把已经取消的任务写成成功。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Hazelcast · 失效持锁者与 fencing 令牌](https://hazelcast.com/blog/long-live-distributed-locks/)
- 开源实现　[Kubernetes client-go · 选主实现的保证边界](https://github.com/kubernetes/client-go/blob/master/tools/leaderelection/leaderelection.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

### 074　子 Agent 挂掉后，怎么让总任务继续？

**困难 · AI 参考回答**　调度器保留成功分支的输出，先跑无依赖的任务。挂掉的分支若只做查询就限次重试，若已发起扣款则先核对回执。必要输入缺失时阻塞下游，可选输入缺失时注明覆盖范围再交付。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 222　如何避免多个 Agent 层层放大幻觉？

**困难 · AI 参考回答**　每条结论附原始证据位置，后续角色区分观察和推断。汇总时拆成可核对的陈述，逐条检查引用能否支持它。三个 Agent 引用同一篇文章只算一个来源，缺乏直接证据的结论保留不确定性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 353　中心协调者的吞吐瓶颈怎么识别？

**困难 · AI 参考回答**　把等待调度、规划推理、子任务执行和汇总分开计时。逐步提高并发，若子任务仍空闲而调度队列持续增长，就检查调度模型限流和串行派发。再用固定计划回放，验证去掉规划开销后吞吐是否恢复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry · 轨迹与子跨度](https://opentelemetry.io/docs/concepts/signals/traces/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 354　中心 Coordinator 崩溃，如何恢复？

**困难 · AI 参考回答**　新协调者先取得任务所有权，恢复最近检查点和已落库的分支结果。对已派发但缺少回执的任务按调用编号查状态，确认没执行才重新派发。恢复后从依赖已满足的节点继续。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 355　多个 Coordinator 能否直接消除单点？

**困难 · AI 参考回答**　多个副本能减少停机时间，也可能同时派发同一个任务。按任务分区或选主，接管时更新代次，写入端拒绝旧代次，派发端按任务号去重。还要演练主节点断网后恢复，检查共享存储是否仍是单点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes · Lease 与选主](https://kubernetes.io/docs/concepts/architecture/leases/)
- 开源实现　[Kubernetes client-go · 选主实现的保证边界](https://github.com/kubernetes/client-go/blob/master/tools/leaderelection/leaderelection.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 357　任务拆分无法完全隔离时如何协作？

**困难 · AI 参考回答**　把共享部分先定成版本化接口，例如先确定报表口径，再并行算各地区结果。分支只写自己的产物，由一个节点合并。口径改变就标记受影响的旧结果失效，按依赖关系局部重跑。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 474　多个 Agent 产出相互冲突的结论，如何仲裁？

**困难 · AI 参考回答**　先把争议拆成可验证的断言。代码结论跑测试，订单状态查权威系统，主观质量按明确评分表盲评并交换展示顺序。证据仍不足时保留分歧，涉及高风险决策就交人工裁定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

### 505　如何将一台电脑上运行的 Agent 任务交给另一台？

**困难 · AI 参考回答**　在安全边界暂停任务，把线程标识、检查点、工作区版本和产物一起保存。新机器取得执行权后重建依赖并重新授权，核对未决调用再恢复。原机器上的浏览器连接和本地路径需要单独重建。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-dev-2938917/)

### 725　多个 Agent 对共享任务给出冲突结论时怎么办？

**困难 · AI 参考回答**　先核对各自读取的数据版本。例如库存结论相反，可能一方读到了预占前的快照。统一时间点重新查库存，再由一个负责者按版本条件提交。若仍有争议，保存两份证据并冻结发货操作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-947443546225700864/)

### 978　大模型做规划，小模型做执行，怎样保证执行质量？

**困难 · AI 参考回答**　大模型把子任务拆成输入、允许的工具和可检查的验收条件。小模型执行后先做格式校验，再用测试或业务系统核实结果。失败才升级给强模型，用同一套任务比较端到端通过率、升级率和总费用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)
