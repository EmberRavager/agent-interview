# 部署与可观测性 · 15 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 7 题](#easy) → [中等 · 2 题](#medium) → [困难 · 6 题](#hard)

<a name="easy"></a>

## 简单 · 7 题

### 094　告警系统用定时轮询还是消息队列触发？

**简单 · AI 参考回答**　**有可靠事件源且要求低延迟时我选消息队列，只有查询接口时就用轮询。**

上游只能查询时轮询易接入，但存在延迟和空查。消息队列适合实时事件和削峰，需要处理重复、积压与丢失补偿。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Alertmanager](https://prometheus.io/docs/alerting/latest/alertmanager/)
- 开源实现　[Alertmanager 分发](https://github.com/prometheus/alertmanager/blob/main/dispatch/dispatch.go)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[RocketMQ 实践](https://github.com/apache/rocketmq/blob/develop/docs/cn/best_practice.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 165　如何在消息积压恶化前发现问题？

**简单 · AI 参考回答**　**最有用的预警是消费持续追不上生产，同时最老消息的等待时间不断增长。**

监测生产与消费速率差、最老未消费消息年龄及各分区滞后量，按持续时间告警。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Prometheus 埋点](https://prometheus.io/docs/practices/instrumentation/)
- 开源实现　[RocketMQ PushConsumer](https://github.com/apache/rocketmq/blob/develop/client/src/main/java/org/apache/rocketmq/client/consumer/DefaultMQPushConsumer.java)
- 论文与评测　[RocketMQ 消费测试](https://github.com/apache/rocketmq/blob/develop/client/src/test/java/org/apache/rocketmq/client/consumer/DefaultMQPushConsumerTest.java)（测试选读）检查消费参数与订阅，积压原因需要线上指标。
- 国内开发实践　[JavaGuide 消息队列](https://github.com/Snailclimb/JavaGuide/blob/main/docs/high-performance/message-queue/message-queue.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 179　CPU 利用率低为何系统仍然很慢？

**简单 · AI 参考回答**　**CPU 低只能说明计算资源有空闲，请求可能大半时间都在排队或等待外部结果。**

检查 I/O 等待、锁竞争和连接池排队。根据阻塞位置优化并发或缩短临界区。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 在线监控](https://sre.google/sre-book/monitoring-distributed-systems/)
- 开源实现　[Prometheus Python · Histogram](https://github.com/prometheus/client_python/blob/master/prometheus_client/metrics.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

### 452　Agent 部署和监控与传统 API 有哪些差异？

**简单 · AI 参考回答**　**Agent 的部署单位往往是一项可暂停和恢复的任务，监控也要从单次请求延伸到整条执行轨迹。**

长任务需要调度与恢复，同时追踪模型版本、工具路径、用量和完成结果，不能只监控 HTTP 成功率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 455　长链路 Agent 如何用 Trace ID 跨服务追踪？

**简单 · AI 参考回答**　**让同一任务的调用传播追踪上下文，用 Trace ID 聚合、用父子 Span 还原调用关系。**

入口生成并沿 HTTP 和消息头传播追踪上下文，各次模型与工具调用创建独立 Span，重试带序号。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry 传播](https://opentelemetry.io/docs/concepts/context-propagation/)
- 开源实现　[TraceContext](https://github.com/open-telemetry/opentelemetry-python/blob/main/opentelemetry-api/src/opentelemetry/trace/propagation/tracecontext.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 466　SQL 已经很快，接口仍慢，接下来查哪里？

**简单 · AI 参考回答**　**先拆开接口总耗时和数据库执行耗时，重点查排队、网络往返和结果处理。**

分解连接池排队、查询次数、远程服务、序列化与网络耗时，重点检查串行依赖和大响应体。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964154737593425920?sourceSSR=post)

### 951　调用大模型 API 失败，从哪些层面定位？

**简单 · AI 参考回答**　先取请求 ID 和错误码，核查网络、鉴权、配额、上下文长度及请求格式，再用最小请求复现。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

<a name="medium"></a>

## 中等 · 2 题

### 095　轮询任务增长后，如何避免同时触发造成压力？

**中等 · AI 参考回答**　按任务 ID 分片并错开触发时间，每批限制并发。监控队列延迟和下游负载，必要时降低低优先级任务频率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS Builders’ Library · 超时、重试和退避](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- 开源实现　[LangGraph · run_with_retry](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_retry.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[阿里 Sentinel](https://github.com/alibaba/Sentinel/blob/master/README.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 181　如何排查 CPU 突然打满？

**中等 · AI 参考回答**　先定位进程与线程，再采样热点栈，对齐请求量、GC 和发布变化，复测定位出的热点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 在线监控](https://sre.google/sre-book/monitoring-distributed-systems/)
- 开源实现　[Prometheus Python · Histogram](https://github.com/prometheus/client_python/blob/master/prometheus_client/metrics.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

<a name="hard"></a>

## 困难 · 6 题

### 344　日均十万任务，每次五个 200ms 工具和一次 800ms 推理，需要多大并发？

**困难 · AI 参考回答**　假设调用串行且无额外等待，单任务耗时 5×0.2+0.8=1.8 秒。日均到达率约 1.16 次/秒，平均在途约 2.08 个任务。按峰值分别估算工具和推理并发，再计入排队、重试与限额。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 在线监控](https://sre.google/sre-book/monitoring-distributed-systems/)
- 开源实现　[Prometheus Python · Histogram](https://github.com/prometheus/client_python/blob/master/prometheus_client/metrics.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 667　浏览器进程池复用如何避免用户数据串用？

**困难 · AI 参考回答**　按任务创建隔离上下文，结束时关闭并清理下载文件，监控进程内存，定期回收异常实例。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Playwright 上下文](https://playwright.dev/docs/browser-contexts)
- 开源实现　[Playwright BrowserContext](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/browserContext.ts)
- 论文与评测　[Playwright 存储](https://github.com/microsoft/playwright/blob/main/tests/library/browsercontext-storage-state.spec.ts)（测试选读）检查上下文间的存储状态，防止用户数据串用。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 705　向量化 P50 很快，P95 很慢，怎么查？

**困难 · AI 参考回答**　按输入长度和批次分桶，把排队、推理、网络和重试分别计时，回看慢请求的轨迹。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Prometheus · 直方图与分位数](https://prometheus.io/docs/practices/histograms/)
- 开源实现　[Prometheus Python · Histogram](https://github.com/prometheus/client_python/blob/master/prometheus_client/metrics.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

### 809　配置中心不可用时如何保证服务仍能启动？

**困难 · AI 参考回答**　本地保留最近校验过的配置及版本，启动失败时按允许的有效期加载，敏感策略无法确认则关闭相关能力。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[K8s 配置](https://kubernetes.io/docs/concepts/configuration/configmap/)
- 开源实现　[Nacos 本地快照](https://github.com/alibaba/nacos/blob/develop/client/src/main/java/com/alibaba/nacos/client/config/impl/LocalConfigInfoProcessor.java)
- 论文与评测　[Nacos 快照测试](https://github.com/alibaba/nacos/blob/develop/client/src/test/java/com/alibaba/nacos/client/config/impl/LocalConfigInfoProcessorTest.java)（测试选读）验证快照的保存和加载。
- 国内开发实践　[Nacos](https://github.com/alibaba/nacos/blob/develop/README.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

### 841　诊断线上指标异常时怎样避免诊断本身拖慢服务？

**困难 · AI 参考回答**　先看已有遥测，在少数实例短时采样，限制采集频率和开销，设置自动停止条件。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 在线监控](https://sre.google/sre-book/monitoring-distributed-systems/)
- 开源实现　[Prometheus Python · Histogram](https://github.com/prometheus/client_python/blob/master/prometheus_client/metrics.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-second-round-944286343738257408/)

### 870　座舱 Agent 如何做 OTA 版本管理和回退？

**困难 · AI 参考回答**　绑定模型、提示、工具与车型兼容矩阵，按车队分批发布，监控关键指令回退并保留可恢复的旧包。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[K8s 发布](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)
