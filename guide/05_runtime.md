# 运行时与故障恢复 · 39 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 7 题](#easy) → [中等 · 16 题](#medium) → [困难 · 16 题](#hard)

<a name="easy"></a>

## 简单 · 7 题

### 173　如何校准历史消息和工具调用 ID 的关系？

**简单 · AI 参考回答**　**用调用 ID 关联请求和结果，即使并行工具倒序返回也能正确配对。**

按工具调用 ID 将请求与结果配对，不能按返回顺序配。并行结果可能乱序。恢复历史时检查缺失、重复和孤立结果，压缩时保留完整配对，缺少回执就回查或标记未知。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · Chat Completions 消息结构](https://platform.openai.com/docs/api-reference/chat/create)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

### 174　Agent 声称执行成功却没真正执行，怎样预防？

**简单 · AI 参考回答**　**只有业务系统能证明目标状态已达成时，才允许向用户报成功。**

把模型输出的成功声明与业务终态分开。以建单为例，检查工具回执里的工单 ID，再按 ID 核实对象和状态。只收到受理响应时显示处理中，缺少执行证据时不能宣告完成。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

### 192　审计信息能帮助发现哪些 Agent 问题？

**简单 · AI 参考回答**　**审计记录能定位从用户授权到实际执行之间的偏差，比如越权、重复执行和虚报成功。**

关联用户身份、任务和调用 ID 后，可以查出谁批准了哪次动作、参数有没有变化、是否重复执行以及结果在哪一步丢失。保留策略版本和必要回执，对敏感入参与返回值脱敏。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry · 轨迹与子跨度](https://opentelemetry.io/docs/concepts/signals/traces/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 282　循环中断一定代表执行失败吗？

**简单 · AI 参考回答**　**中断只说明本轮停止了，等待审批、正常完成和执行失败需要看不同的停止原因。**

中断可能表示主动等待审批、用户暂停、达到限制或执行异常。检查中断原因、检查点和外部结果后再定状态。可恢复的等待保留原任务，真正失败的步骤才进入重试或补偿。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 332　Planner 与 Executor 为什么用异步调度？

**简单 · AI 参考回答**　**异步调度让规划器不必阻塞等待慢工具，也便于独立步骤并行执行。**

规划可能很快，工具执行却会等待网络或外部审批。调度器把就绪步骤入队，执行器按容量领取并回传状态，让其他任务继续。异步会引入重复与乱序，需用任务 ID、计划版本和前置条件约束。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[Kubernetes client-go · workqueue.Get 和 Done](https://github.com/kubernetes/client-go/blob/master/util/workqueue/queue.go)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 607　取消异步工具协程能证明外部操作未发生吗？

**简单 · AI 参考回答**　不能。Task.cancel 只是向本地协程请求取消，远端可能已经接收并提交。即使本地收到取消异常，也要通过任务号查询远端结果。若需要撤销，另走业务取消或补偿流程。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python asyncio · 任务取消与清理](https://docs.python.org/3/library/asyncio-task.html)
- 开源实现　[CPython · Task.cancel 及其取消请求](https://github.com/python/cpython/blob/main/Lib/asyncio/tasks.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

### 608　检查点和幂等机制分别防什么？

**简单 · AI 参考回答**　检查点回答从哪里继续，幂等键回答同一请求再次到达会不会重复产生副作用。最危险的窗口是远端已经成功、本地还没记录结果。此时从旧快照恢复仍要查回执或复用原键。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

<a name="medium"></a>

## 中等 · 16 题

### 043　Worker 进程崩溃后，Lease 怎么处理？

**中等 · AI 参考回答**　Worker 定期续约。崩溃后等待租约过期，新执行者用原子操作重新领取并取得新代次。接管时核对已发送但没回执的动作。旧进程恢复后可能继续运行，写入必须携带可校验的代次。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[etcd · 租约与原子比较事务](https://etcd.io/docs/v3.6/learning/api/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 048　根因分析错了，LangGraph 怎么重新触发诊断？

**中等 · AI 参考回答**　增加验证节点，诊断不成立就沿条件边回到诊断节点，带上反例、已排除原因和可用证据。清空依赖错误根因的结论，保留有效观测。重复同一假设或预算用尽时转人工。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 049　长周期运行怎样避免 Agent 偏离原目标？

**中等 · AI 参考回答**　将用户目标、约束和验收条件保存在独立任务状态里，压缩历史后仍带入下一轮。每个里程碑检查新增动作是否推进目标。只有明确的新指令才能更新目标版本，工具输出不能自行改写任务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

### 172　Agent 运行时用户补充指令，如何让新要求生效？

**中等 · AI 参考回答**　给新指令编号并绑定当前任务，在安全边界暂停，比较新旧约束。作废冲突步骤和旧审批，保留仍有效的回执。恢复时检查版本，防止正在途中的旧结果覆盖用户的新决定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

### 246　怎样让任务自动恢复而不把每次异常都推给用户？

**中等 · AI 参考回答**　短暂网络故障按预算退避重试，参数错误反馈给上游修正，明确失败可走备用路径。写入结果未知先查回执，不直接重发。仅在缺少授权、证据不足或高风险冲突时请求用户介入。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Temporal · Activity 执行超时与重试](https://docs.temporal.io/activity-execution)
- 开源实现　[LangGraph · run_with_retry](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_retry.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 284　Checkpointer 的持久化存储如何设计？

**中等 · AI 参考回答**　以线程、命名空间和检查点 ID 定位快照，另存父版本、通道数据与任务写入。保存操作要能去重，恢复时校验版本链和未合并的写入。按数据敏感性设置访问控制、保留周期及恢复演练。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 437　两个执行者都读到版本 7，CAS 能保证什么？

**中等 · AI 参考回答**　若两人在同一存储中都要求当前版本为 7，并在写成功时改成 8，只有一个能提交。失败方需重读后决定合并或放弃。CAS 保护这次条件写，无法撤回两人此前已经发出的外部请求。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[etcd · 租约与原子比较事务](https://etcd.io/docs/v3.6/learning/api/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 473　人工审批被驳回或超时，任务怎样继续？

**中等 · AI 参考回答**　持久化待审批动作、参数摘要、有效期和任务版本。驳回后结束或按反馈调整，超时默认保持未授权。LangGraph 恢复时会从当前节点开头重跑，最好将写操作放到审批通过之后并独立去重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

### 501　填申请时切去修改 PPT，回来怎么续填？

**中等 · AI 参考回答**　为申请和 PPT 分配不同任务 ID。切换前保存申请草稿、已确认字段和下一步。回来后按用户和任务恢复，重新检查表单版本及失效选项，只补问缺失内容，避免把 PPT 的上下文带入申请。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-development-intern-second-interview-964293338499158016/)

### 502　建单成功才有单号，超时后用什么查？

**中等 · AI 参考回答**　创建前生成客户端请求号，重试同一操作时复用，服务端将请求号、参数摘要和最终工单号关联保存。超时后按请求号查状态。如果第三方只支持按单号查询，先明确可用的对账渠道和重复风险。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 请求令牌、迟到请求与安全重试](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-development-intern-second-interview-964293338499158016/)

### 555　批量生成素材如何从断点续跑？

**中等 · AI 参考回答**　给每份素材保存输入指纹、处理阶段、产物地址与尝试编号。恢复时先验证已完成文件，再调度缺失或损坏的步骤。已发起但没收到结果的生成请求先查供应商任务，防止重复收费。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

### 622　五分钟的任务突然耗时二十分钟，先查哪里？

**中等 · AI 参考回答**　对齐快慢两次任务的调用树，沿关键路径区分步骤增加和单步变慢。把排队、模型首字、生成、工具和退避分别计时。并行耗时不能直接相加，再核对模型版本、输入长度与重试数量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry · 轨迹与子跨度](https://opentelemetry.io/docs/concepts/signals/traces/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

### 636　异步工具要执行十分钟，模型如何等待再接手？

**中等 · AI 参考回答**　工具先返回外部任务 ID，运行时保存等待状态并释放模型请求。用回调或有上限的轮询接收结果，核实身份、任务版本和是否已处理，再恢复执行。超时先查状态，避免再次提交耗时任务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Temporal · Activity 执行超时与重试](https://docs.temporal.io/activity-execution)
- 开源实现　[Temporal Python · 活动取消和心跳](https://github.com/temporalio/sdk-python/blob/main/temporalio/worker/_activity.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 657　五个 Agent 串行运行，恢复粒度选整场会话还是节点？

**中等 · AI 参考回答**　会话保留全局目标和任务版本，节点边界保存可复用输出与回执。五个节点串行时，优先在昂贵步骤、外部写入和人工等待处持久化。小步骤可合并，按最坏重算成本和存储开销选粒度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

### 902　A 调 B、B 又回调 A，怎样防止互相递归？

**中等 · AI 参考回答**　传递根任务 ID、调用路径和剩余预算，检查相同节点、参数及状态是否重复。允许有进展的迭代，发现无进展回边时返回明确错误。各层共享总步数和截止时间，避免每次转交重置限制。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-llm-agent-first-round-2932053/)

### 924　本地 Agent 没任务仍在空转，怎样定位和修复？

**中等 · AI 参考回答**　对照 CPU、队列长度、空读取和唤醒次数。若循环不断检查空队列，改为阻塞等待或事件通知，失败后退避。再检查是否有重复定时器和任务自我入队，验证空闲开销下降且首个请求仍能及时唤醒。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python asyncio · 队列与等待](https://docs.python.org/3/library/asyncio-queue.html)
- 开源实现　[Kubernetes client-go · workqueue.Get 和 Done](https://github.com/kubernetes/client-go/blob/master/util/workqueue/queue.go)
- 论文与评测　[Borg · 集群调度与资源利用](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/)（摘要）研究讨论准入控制和资源调度，智能体服务还需按实际负载设预算。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

<a name="hard"></a>

## 困难 · 16 题

### 041　工单创建超时，但外部系统可能已写入，如何恢复？

**困难 · AI 参考回答**　先把任务标记为结果未知，用提交前保存的请求号查工单。查到就补记单号，确认未执行才重发。下游支持幂等时复用原键与参数。既不能查询也没有去重契约时转人工对账，避免一单变两单。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 请求令牌、迟到请求与安全重试](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

### 042　Reconcile 怎么把异常任务恢复到正确状态？

**困难 · AI 参考回答**　先读任务期望状态，再查外部回执和已落库的步骤。比如工单已建但本地缺单号，就补单号而不再次建单。每次只执行可安全重复的修正，用版本条件提交，仍有差异则退避重查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes · 期望状态和控制器循环](https://kubernetes.io/docs/concepts/architecture/controller/)
- 开源实现　[Kubernetes client-go · workqueue.Get 和 Done](https://github.com/kubernetes/client-go/blob/master/util/workqueue/queue.go)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 044　Fencing Token 怎么避免新旧 Worker 相互覆盖？

**困难 · AI 参考回答**　每次成功接管都分配更大的令牌。资源端在同一事务里比较令牌和已接受的最大代次，拒绝旧代次并更新水位。例如已接受 8 就拒绝 7。相同代次内重复提交仍靠操作 ID 去重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Hazelcast · 失效持锁者与 fencing 令牌](https://hazelcast.com/blog/long-live-distributed-locks/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 045　为什么已有租约，还需要在写入端校验令牌？

**困难 · AI 参考回答**　租约过期只改变协调服务的判断。旧进程可能因长暂停错过续约，醒来时仍会发送先前准备好的写入。写入端应在提交时检查代次，单独在请求前读一次锁仍有时间差。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Hazelcast · 失效持锁者与 fencing 令牌](https://hazelcast.com/blog/long-live-distributed-locks/)
- 开源实现　[Kubernetes client-go · 选主实现的保证边界](https://github.com/kubernetes/client-go/blob/master/tools/leaderelection/leaderelection.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 046　能保证同一时刻只有一个 Worker 在构建吗？

**困难 · AI 参考回答**　网络分区或进程暂停时，新旧 Worker 的计算可能重叠。构建放在不同工作目录，产物按尝试编号隔离，发布时原子检查当前代次。若连重复计算都不允许，还需要能停止旧执行环境的外部机制。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes · Lease 与选主](https://kubernetes.io/docs/concepts/architecture/leases/)
- 开源实现　[Kubernetes client-go · 选主实现的保证边界](https://github.com/kubernetes/client-go/blob/master/tools/leaderelection/leaderelection.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 047　怎么设计进程崩溃后仍可恢复的状态机？

**困难 · AI 参考回答**　保存任务 ID、状态版本、当前节点、输入引用和已完成步骤。发送外部操作前记录意图与幂等键，完成后保存回执。恢复时先对账未知动作，再从尚未完成的依赖处继续，用故障注入覆盖每个落盘间隙。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

### 171　用户中途打断工具调用怎么办？

**困难 · AI 参考回答**　先停止调度后续步骤，再把取消请求传给正在执行的工具。工具已提交的副作用不一定能撤回。把已取消、已完成和结果未知分开记录，向用户说明剩余影响，需要反向操作时另行确认。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python asyncio · 任务取消与清理](https://docs.python.org/3/library/asyncio-task.html)
- 开源实现　[CPython · Task.cancel 及其取消请求](https://github.com/python/cpython/blob/main/Lib/asyncio/tasks.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

### 245　A 后并行执行 B、C、D，D 崩溃后 E 怎么继续？

**困难 · AI 参考回答**　假设 E 依赖三条分支且已启用持久化。先检查 B、C 的任务写入是否成功保存，再核对 D 的外部动作。恢复时复用已保存的分支结果，补完 D 后再合并进入 E。没有持久记录时不能假定不会重跑。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 285　恢复任务时用户权限或模型版本变化怎么办？

**困难 · AI 参考回答**　恢复前重新读取身份、权限和工具策略。失去权限就阻止后续动作，不能沿用快照授权。模型或工具版本变化时先检查输入输出兼容性，必要时从安全边界重新规划，并保留旧版本审计记录。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 333　恢复任务时发现快照不一致怎么办？

**困难 · AI 参考回答**　先停写，核对快照版本、父节点、分支写入和产物引用，定位最近完整检查点。用事件记录重建后续状态，并向外部系统核对副作用。无法证明某次写入是否发生时，保留未知状态等待对账。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 436　存在依赖且用户会中途改主意，DAG 和状态机各管什么？

**困难 · AI 参考回答**　DAG 表达某版计划的依赖与可并行步骤，状态机管理运行、等待、取消和补偿。用户改目标后生成新版依赖图，标记受影响节点。旧任务的迟到结果只进历史，不能推进新计划。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 527　慢工具耗尽多 Agent 的资源，重试又放大流量怎么办？

**困难 · AI 参考回答**　先按工具和租户隔离并发池，限制队列与等待时间，慢服务达到阈值后快速失败。只在一个层级重试，设置总预算、指数退避和随机抖动。观察排队时间与实际下游请求量是否一起下降。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[LangGraph · run_with_retry](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_retry.py)
- 论文与评测　[Borg · 集群调度与资源利用](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/)（摘要）研究讨论准入控制和资源调度，智能体服务还需按实际负载设预算。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 554　数据库已提交、工具还没调用就宕机，任务怎么续跑？

**困难 · AI 参考回答**　预防时把业务更新和待调用事件写入同一数据库事务，后台投递并按事件 ID 去重。若事故发生时尚无事件表，需从已提交业务状态扫描缺口，核对外部记录后补任务。事务消息也不自动保证工具只执行一次。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 事务发件箱和重复投递](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- 开源实现　[RocketMQ · 事务消息生产者](https://github.com/apache/rocketmq/blob/develop/client/src/main/java/org/apache/rocketmq/client/producer/TransactionMQProducer.java)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[Apache RocketMQ · 事务消息与回查](https://rocketmq.apache.org/zh/docs/featureBehavior/04transactionmessage/)

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

### 621　如何验证取消机制确实生效？

**困难 · AI 参考回答**　分别在排队、执行中、远端已提交但尚未回执时取消。核对后续步骤是否停止、资源是否释放、远端实际状态是否如实展示。模拟迟到回调和进程重启，验证任务不会意外复活。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python asyncio · 任务取消与清理](https://docs.python.org/3/library/asyncio-task.html)
- 开源实现　[Temporal Python · 活动取消和心跳](https://github.com/temporalio/sdk-python/blob/main/temporalio/worker/_activity.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

### 658　消息重发时如何同时避免重复回复与漏回复？

**困难 · AI 参考回答**　接收端按消息 ID 去重，在同一事务里保存处理结果与待发回复。发送端重试时复用回复 ID，客户端按 ID 去重。若渠道没有幂等或确认能力，只能结合查询、补拉与对账降低风险。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 事务发件箱和重复投递](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[Apache RocketMQ · 事务消息与回查](https://rocketmq.apache.org/zh/docs/featureBehavior/04transactionmessage/)

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

### 925　长任务运行中用户又发来新问题，系统怎么处理？

**困难 · AI 参考回答**　先判断是查进度、修改原目标还是独立提问。查进度只读已有状态，修改目标在安全点暂停并更新计划版本，独立问题开新任务。界面和日志带任务 ID，避免两个任务的流式输出混在一起。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)
