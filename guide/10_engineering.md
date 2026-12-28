# 服务与工程实践 · 34 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 11 题](#easy) → [中等 · 15 题](#medium) → [困难 · 8 题](#hard)

<a name="easy"></a>

## 简单 · 11 题

### 096　两次问法相近，实际意图不同，怎样区分？

**简单 · AI 参考回答**　**我会看用户想改变哪个业务状态，不能只看两句话有多像。**

“能取消吗”是在问规则，“帮我取消”才可能要求执行。先结合上下文确认具体订单，涉及真实写入且意图不清时，先问用户是咨询规则还是确认取消。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

### 161　HTTP 429 表示什么，客户端如何响应？

**简单 · AI 参考回答**　**429 表示请求触发限流，客户端应先降低请求速率，再判断能否安全重试。**

HTTP 429 表示请求被限流。若有 Retry-After，按秒数或 HTTP 日期等待，否则采用有随机抖动的指数退避。限制总时长和重试次数，涉及写入先确认幂等性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC6585 限流](https://www.rfc-editor.org/rfc/rfc6585.txt)
- 开源实现　[OpenAI Python 重试](https://github.com/openai/openai-python/blob/main/src/openai/_base_client.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[阿里 Sentinel](https://github.com/alibaba/Sentinel/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 162　POST、PUT 和 PATCH 的语义有何区别？

**简单 · AI 参考回答**　**POST 提交处理请求，PUT 定义目标资源的期望状态，PATCH 描述要应用的修改。**

POST 让目标按业务语义处理提交内容。PUT 用提交的表示创建或替换指定资源，语义幂等。PATCH 提交变更指令，是否幂等取决于操作，例如设成 3 与增加 3 不同。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC5789 PATCH](https://www.rfc-editor.org/rfc/rfc5789.txt)
- 开源实现　[Requests HTTP 动词](https://github.com/psf/requests/blob/main/src/requests/api.py)
- 论文与评测　[Requests 请求测试](https://github.com/psf/requests/blob/main/tests/test_requests.py)（测试选读）检验 HTTP 请求构造和发送，应用幂等另行验收。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 164　Redis 有持久化，为什么还需要数据库？

**简单 · AI 参考回答**　**Redis 本身可以做数据库，是否还要配关系库取决于业务对事务、查询和数据丢失的容忍度。**

恢复机制不能替代复杂事务、约束与查询。按耐久性、访问模式和内存成本选择主存储。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 持久化](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
- 开源实现　[Redis AOF](https://github.com/redis/redis/blob/unstable/src/aof.c)
- 论文与评测　[Redis AOF 测试](https://github.com/redis/redis/blob/unstable/tests/integration/aof.tcl)（测试选读）覆盖追加文件加载、损坏及恢复。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 254　自然语言请求怎样变成接口调用链？

**简单 · AI 参考回答**　**先把意图映射到业务动作，再根据各接口的输入输出依赖排出调用顺序。**

识别意图与实体，匹配接口契约，补齐和校验参数，按依赖执行并把回执转换为用户结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

### 255　异构业务接口的适配层怎么实现？

**简单 · AI 参考回答**　**适配层对内提供一致的业务语义，对外处理各系统的参数、鉴权和错误差异。**

使用统一请求与响应模型，各适配器负责字段映射、鉴权、错误转换及版本兼容。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

### 277　视频异步处理完成后如何通知用户？

**简单 · AI 参考回答**　**服务端先持久化任务结果，再通知客户端凭任务 ID 获取，断线后也能查到。**

提交时返回任务 ID，完成后推送状态事件。断线后允许通过任务 ID 查询结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WHATWG SSE](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- 开源实现　[fetch-event-source 重连](https://github.com/Azure/fetch-event-source/blob/main/src/fetch.ts)
- 论文与评测　[SSE WPT](https://github.com/web-platform-tests/wpt/blob/master/eventsource/eventsource-onmessage.any.js)（测试选读）检查消息派发。
- 国内开发实践　[MDN 中文 SSE 实例](https://developer.mozilla.org/zh-CN/docs/Web/API/Server-sent_events/Using_server-sent_events)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 279　Redis 中的上传记录是否需要过期时间？

**简单 · AI 参考回答**　**临时上传进度通常要设过期时间，仍在上传的任务要续期，最终记录按业务要求留存。**

Redis 里的进度要有恢复期限，活跃上传可续期。键过期并不会清掉对象存储中的未合并分片，另设终止上传或生命周期规则。重连时先查真实会话状态再决定重传。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS 分片上传](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
- 开源实现　[MinIO 分片](https://github.com/minio/minio/blob/master/cmd/object-multipart-handlers.go)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 305　接入交互方式不同的新渠道，怎样扩展架构？

**简单 · AI 参考回答**　**把渠道差异留在接入层，让核心任务逻辑只处理统一的消息和动作。**

把文本、卡片、流式能力声明为渠道特性，统一业务事件，不支持的交互提供兼容视图。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[EMQX 消息与会话](https://docs.emqx.com/en/emqx/latest/messaging/mqtt-concepts.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 462　消息队列返回结果怎样对应到原始请求？

**简单 · AI 参考回答**　**用请求和结果共同携带的关联 ID 匹配，即使结果乱序到达也能找到原任务。**

提交时生成关联 ID，结果事件带回同一 ID，服务端更新任务并通知订阅者，避免频繁轮询。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 消息与传输绑定](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)
- 开源实现　[MCP Python SDK · Streamable HTTP 客户端](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/streamable_http.py)
- 论文与评测　[MCP 流式传输](https://github.com/modelcontextprotocol/python-sdk/blob/main/tests/client/test_streamable_http.py)（测试选读）检查流式客户端交互与异常。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 463　多用户共享工具时，限流和限制并发有什么差异？

**简单 · AI 参考回答**　**限流管单位时间能开始多少次，并发限制管同一时刻有多少次还没结束。**

按用户与工具维度用令牌桶限制单位时间请求量，再用带租约的信号量限制同时在途数量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[Sentinel 流控](https://github.com/alibaba/Sentinel/blob/master/sentinel-core/src/main/java/com/alibaba/csp/sentinel/slots/block/flow/FlowRuleChecker.java)
- 论文与评测　[Sentinel 限流测试](https://github.com/alibaba/Sentinel/blob/master/sentinel-core/src/test/java/com/alibaba/csp/sentinel/slots/block/flow/FlowRuleCheckerTest.java)（测试选读）核对流量策略与流量统计。
- 国内开发实践　[阿里 Sentinel](https://github.com/alibaba/Sentinel/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

<a name="medium"></a>

## 中等 · 15 题

### 093　模型路由依据哪些条件？

**中等 · AI 参考回答**　先过滤不满足上下文、工具能力和数据合规要求的模型，再按任务难度、延迟预算和成本选择，用线上结果校准。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[RouteLLM 控制器](https://github.com/lm-sys/RouteLLM/blob/main/routellm/controller.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

### 097　用户口语化、有错别字或意图不清，怎么处理？

**中等 · AI 参考回答**　保留原文并生成规范化查询，结合领域词典校正。型号、人名等不确定实体不强改，影响结果时先澄清。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain · MultiQueryRetriever 查询并集](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_query.py)
- 论文与评测　[Rewrite-Retrieve-Read · 查询改写](https://arxiv.org/html/2305.14283v1)（正文选读）研究把改写作为可单独优化的组件，需要结合下游问答验证。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 098　Agent 输出的 JSON 不稳定，怎样设计和校验 Schema？

**中等 · AI 参考回答**　明确必填字段、类型、枚举和可空规则。能用受约束输出就启用，服务端再次校验，失败时按字段报错并限制修复次数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 结构化输出](https://developers.openai.com/api/docs/guides/structured-outputs/)
- 开源实现　[OpenAI 解析](https://github.com/openai/openai-python/blob/main/src/openai/lib/_parsing/_completions.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 100　选用大模型时，直接调用 API 还是私有化部署？

**中等 · AI 参考回答**　先看数据出域要求、并发规模和运维能力。用同一业务集对比效果、延迟及全周期成本，私有化要计入闲置算力与维护。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

### 163　POST 接口怎样支持业务幂等？

**中等 · AI 参考回答**　绑定请求键与参数摘要，原子登记处理状态。同键同参复用结果，参数冲突则拒绝。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 请求令牌、迟到请求与安全重试](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 276　业务接入 Agent，直接改 API 还是用 MCP 配置？

**中等 · AI 参考回答**　单一业务系统可先用轻量适配层把 API 转为模型工具。多个宿主需要共享能力、统一发现或集中维护接口时，再考虑 MCP 服务。无论哪条路径都要在业务端保留身份校验、幂等和调用审计。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[Qwen-Agent · MCPManager 服务连接与工具包装](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/tools/mcp_manager.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 278　视频分片上传怎样支持断点续传？

**中等 · AI 参考回答**　初始化分片上传后保存 upload ID、分片号和各片的 ETag。重连先核对已传分片，再补缺片，按顺序提交清单并校验完整性。多段上传的最终 ETag 不一定是整文件摘要。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS 分片上传](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
- 开源实现　[MinIO 分片](https://github.com/minio/minio/blob/master/cmd/object-multipart-handlers.go)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 304　多渠道消息分发器怎样工作？

**中等 · AI 参考回答**　验证渠道身份，把消息转成统一事件，按会话排序与去重，处理后经原渠道适配器回复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[EMQX 消息与会话](https://docs.emqx.com/en/emqx/latest/messaging/mqtt-concepts.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 308　会话缓冲窗口设成 60 秒，如何证明合理？

**中等 · AI 参考回答**　用脱敏会话离线回放 10、30、60 秒等窗口，标记哪些消息本应合并。分别看漏合并、误合并和首响 P95，再小流量验证。紧急指令和取消操作应绕过等待窗口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Prometheus 埋点](https://prometheus.io/docs/practices/instrumentation/)
- 开源实现　[Prometheus Python · Histogram](https://github.com/prometheus/client_python/blob/master/prometheus_client/metrics.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 512　弱网下 SSE 的重试哪些由浏览器负责？

**中等 · AI 参考回答**　原生 EventSource 在可恢复断线后会重连，服务端可用 retry 字段调整间隔。浏览器能传最后事件 ID，缺失消息要靠服务端保留和重放。用 fetch 自读流则要自己实现这些逻辑。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WHATWG SSE](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- 开源实现　[fetch-event-source 重连](https://github.com/Azure/fetch-event-source/blob/main/src/fetch.ts)
- 论文与评测　[SSE 重试](https://github.com/web-platform-tests/wpt/blob/master/eventsource/format-field-retry.any.js)（测试选读）检查重试间隔字段。
- 国内开发实践　[MDN 中文 SSE 实例](https://developer.mozilla.org/zh-CN/docs/Web/API/Server-sent_events/Using_server-sent_events)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-information-agent-development-2933535/)

### 551　企业级数据接入到验收的流程怎样设计？

**中等 · AI 参考回答**　先确定来源与权限，执行清洗、校验和增量同步，保留数据血缘，用业务样本核对更新及删除效果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-llm-intern-first-2948892/)

### 714　实时推送失败，怎样让在线客户端及时补消息？

**中等 · AI 参考回答**　心跳带上最新序号，发现缺口按区间补拉，按消息 ID 去重，空闲时退避。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WHATWG SSE](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- 开源实现　[fetch-event-source 重连](https://github.com/Azure/fetch-event-source/blob/main/src/fetch.ts)
- 论文与评测　[WPT SSE ID](https://github.com/web-platform-tests/wpt/blob/master/eventsource/format-field-id.any.js)（测试选读）检查事件 ID 字段。
- 国内开发实践　[MDN 中文 SSE 实例](https://developer.mozilla.org/zh-CN/docs/Web/API/Server-sent_events/Using_server-sent_events)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 875　如何防止用户重复点击创建多个长任务？

**中等 · AI 参考回答**　客户端提供幂等键，服务端按用户和键设唯一约束，同键同参数返回既有任务，参数变化则拒绝。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 请求令牌、迟到请求与安全重试](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

### 892　云端 Agent 平台怎样接入老旧服务？

**中等 · AI 参考回答**　用适配器把旧接口封装为有类型的工具，统一身份转换、限流和审计，从只读调用逐步迁移。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

### 893　模型 RPC 耗时长，怎样划分同步和异步调用？

**中等 · AI 参考回答**　同步链路只做校验、创建任务和快速响应，长推理由队列驱动，任务 ID 关联进度、取消和结果查询。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[gRPC 调用](https://grpc.io/docs/what-is-grpc/core-concepts/)
- 开源实现　[gRPC Go](https://github.com/grpc/grpc-go/blob/master/stream.go)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

<a name="hard"></a>

## 困难 · 8 题

### 160　不用消息中间件如何设计异步存取系统？

**困难 · AI 参考回答**　在一个事务内写任务和输入版本，返回任务 ID。后台用条件更新领取到期任务，记录领取者、租约和尝试次数。租约过期可重新领取，结果写回需检查代次，外部副作用另做幂等。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[etcd · 租约与原子比较事务](https://etcd.io/docs/v3.6/learning/api/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 256　大量历史记录怎样导出而不拖慢在线请求？

**困难 · AI 参考回答**　导出前固定数据快照或业务截止点。按时间和唯一 ID 组成稳定游标分批读，流式写入对象存储。限制导出并发、记录断点，完成后核对行数并签发限时下载链接。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL 排序与分页](https://www.postgresql.org/docs/current/queries-limit.html)
- 开源实现　[PostgreSQL Limit](https://github.com/postgres/postgres/blob/master/src/backend/executor/nodeLimit.c)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

### 296　回测长任务如何异步执行？

**困难 · AI 参考回答**　冻结数据与策略版本，提交作业返回 ID。后台分段执行、保存检查点，完成后发布报告。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 306　渠道异常断开时如何避免消息丢失？

**困难 · AI 参考回答**　持久化接收游标，退避重连并补拉缺口。源端不支持重放时明确提示并执行对账。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WHATWG SSE](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- 开源实现　[fetch-event-source 重连](https://github.com/Azure/fetch-event-source/blob/main/src/fetch.ts)
- 论文与评测　[WPT SSE ID](https://github.com/web-platform-tests/wpt/blob/master/eventsource/format-field-id.any.js)（测试选读）检查事件 ID 字段。
- 国内开发实践　[MDN 中文 SSE 实例](https://developer.mozilla.org/zh-CN/docs/Web/API/Server-sent_events/Using_server-sent_events)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 307　会话锁应该锁到什么粒度？

**困难 · AI 参考回答**　以租户和会话 ID 作为键，只保护状态迁移。模型调用期间释放锁，写回时核对版本。若多轮输入已改变目标，旧结果要丢弃或重新规划。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[etcd · 租约与原子比较事务](https://etcd.io/docs/v3.6/learning/api/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 715　大量群成员同时发消息怎么减少推送开销？

**困难 · AI 参考回答**　消息在群内定序并持久化，按网关合并投递，每个网关只向自己维护的在线连接分发。给慢连接设缓冲上限，落后太多就只通知最新序号，让客户端按游标拉取缺口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[EMQX 消息与会话](https://docs.emqx.com/en/emqx/latest/messaging/mqtt-concepts.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 770　商品计价系统怎样支持动态更新优惠策略？

**困难 · AI 参考回答**　把规则做成带版本的策略，明确优先级和叠加关系。订单记录计价快照，保证历史金额可复算。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python Decimal](https://docs.python.org/3/library/decimal.html)
- 开源实现　[CPython Decimal](https://github.com/python/cpython/blob/main/Lib/_pydecimal.py)
- 论文与评测　[Decimal 测试](https://github.com/python/cpython/blob/main/Lib/test/test_decimal.py)（测试选读）检查精度、舍入与异常。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

### 868　某 URL 任意一秒只能处理 100 次请求，如何精确限制？

**困难 · AI 参考回答**　按 URL 建有序集合，用统一时钟取毫秒时间，原子删除一秒前及更早的记录、计数并在不足 100 条时写入。成员用唯一请求 ID，避免同毫秒覆盖。跨实例必须共享同一计数口径。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 有序集合](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
- 开源实现　[Redis zset](https://github.com/redis/redis/blob/unstable/src/t_zset.c)
- 论文与评测　[Redis 有序集合测试](https://github.com/redis/redis/blob/unstable/tests/unit/type/zset.tcl)（测试选读）检查按分数筛选和排名。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-interview-06-931372614759481344/)
