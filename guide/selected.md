# Agent 工程师面试精选

从 20 篇社区帖子选出 65 道题，按工程场景串联。除注明同一篇的案例外，分组为编辑编排，不代表面试顺序或出现频率。回答由 AI 撰写。

## 考前速刷 15 题

- [工单创建超时，但外部系统可能已写入，如何恢复？](#pick41)
- [Fencing Token 怎么避免新旧 Worker 相互覆盖？](#pick44)
- [RAG 召回差时，排查顺序是什么？](#pick18)
- [两路召回用 RRF 融合，为什么不直接把分数相加？](#pick12)
- [正常查询也能取数，数据分析 Agent 增加了什么价值？](#pick89)
- [单 Agent 与多 Agent 怎样做对照评测？](#pick59)
- [工具参数通过 JSON Schema 后，为什么仍不能直接执行？](#pick80)
- [维修手册夹带跳过审批的指令，只改系统提示词够吗？](#pick79)
- [主 Agent 给子 Agent 传上下文，摘要丢字段怎么办？](#pick21)
- [多个 Agent 同时修改同一文件，如何避免冲突？](#pick73)
- [换了更强的模型，任务完成率反而下降，怎么定位？](#pick57)
- [用户确认一小时的会议后，组织者改成了九十分钟，能直接更新吗？](#pick435)
- [三组样本量为 80、10、10，成功数从 76、7、6 变成 79、8、3，应该发布吗？](#pick441)
- [如何评价 Agent 生成的代码质量？](#pick66)
- [理赔金额算错了，怎么校验和兜底？](#pick88)

## 工单超时，能不能重试

先说清外部结果未知时如何对账，再说明两个执行者同时恢复时谁有写入权。

<a name="pick41"></a>

### 41 · 工单创建超时，但外部系统可能已写入，如何恢复？

**困难**　先把任务标记为结果未知，用提交前保存的请求号查工单。查到就补记单号，确认未执行才重发。下游支持幂等时复用原键与参数。既不能查询也没有去重契约时转人工对账，避免一单变两单。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 请求令牌、迟到请求与安全重试](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick40"></a>

### 40 · 工具调用三秒还没返回，超时时间怎么定？

**中等**　三秒是否过长取决于总时限和下游分布。先定可接受的误超时率，再参考对应延迟分位并预留网络开销。长任务可返回任务 ID。写入请求超时后先查状态，不能直接认定未执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS Builders’ Library · 超时、重试和退避](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick47"></a>

### 47 · 怎么设计进程崩溃后仍可恢复的状态机？

**困难**　保存任务 ID、状态版本、当前节点、输入引用和已完成步骤。发送外部操作前记录意图与幂等键，完成后保存回执。恢复时先对账未知动作，再从尚未完成的依赖处继续，用故障注入覆盖每个落盘间隙。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick43"></a>

### 43 · Worker 进程崩溃后，Lease 怎么处理？

**中等**　Worker 定期续约。崩溃后等待租约过期，新执行者用原子操作重新领取并取得新代次。接管时核对已发送但没回执的动作。旧进程恢复后可能继续运行，写入必须携带可校验的代次。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[etcd · 租约与原子比较事务](https://etcd.io/docs/v3.6/learning/api/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick44"></a>

### 44 · Fencing Token 怎么避免新旧 Worker 相互覆盖？

**困难**　每次成功接管都分配更大的令牌。资源端在同一事务里比较令牌和已接受的最大代次，拒绝旧代次并更新水位。例如已接受 8 就拒绝 7。相同代次内重复提交仍靠操作 ID 去重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Hazelcast · 失效持锁者与 fencing 令牌](https://hazelcast.com/blog/long-live-distributed-locks/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick46"></a>

### 46 · 能保证同一时刻只有一个 Worker 在构建吗？

**困难**　网络分区或进程暂停时，新旧 Worker 的计算可能重叠。构建放在不同工作目录，产物按尝试编号隔离，发布时原子检查当前代次。若连重复计算都不允许，还需要能停止旧执行环境的外部机制。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes · Lease 与选主](https://kubernetes.io/docs/concepts/architecture/leases/)
- 开源实现　[Kubernetes client-go · 选主实现的保证边界](https://github.com/kubernetes/client-go/blob/master/tools/leaderelection/leaderelection.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick42"></a>

### 42 · Reconcile 怎么把异常任务恢复到正确状态？

**困难**　先读任务期望状态，再查外部回执和已落库的步骤。比如工单已建但本地缺单号，就补单号而不再次建单。每次只执行可安全重复的修正，用版本条件提交，仍有差异则退避重查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes · 期望状态和控制器循环](https://kubernetes.io/docs/concepts/architecture/controller/)
- 开源实现　[Kubernetes client-go · workqueue.Get 和 Done](https://github.com/kubernetes/client-go/blob/master/util/workqueue/queue.go)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 检索有结果，回答却错了

先定位证据在哪一层丢失，再解释每次增加检索复杂度能换来什么。

<a name="pick18"></a>

### 18 · RAG 召回差时，排查顺序是什么？

**中等**　**我会跟踪一条已知正确的证据，找到它第一次从检索链路里消失的位置。**

例如搜索“试用期能否休年假”。先核对有效制度里确有这条规定，解析后没有漏页，查询用户也有权读取。再查切块是否把试用期和例外拆开，在同一权限范围内，分别看原查询、改写查询的召回结果及重排后的名单。

若同一向量做精确搜索能命中、近似搜索却漏掉，就查索引参数。若证据已经进入最终上下文，答案却说反了，就该查生成和引用，继续调召回解决不了这个问题。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick17"></a>

### 17 · 项目里的 chunk size 是怎么定的？

**中等**　**我会用真实问题测出能容纳完整证据、又不挤掉其他证据的块长。**

比如退货政策的答案往往包含期限和例外。我会先标出原文中必须同时出现的句子，再用实际分词器试 256、512、1024 token 等候选值。固定检索器和最终输入预算，先比较块长，再单独调重叠量。

如果短块容易命中却总丢例外条款，可以先召回短块，再补相邻段落。最终用回答正确率、证据覆盖和索引成本选型，这几档数值只是实验起点。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick11"></a>

### 11 · 为什么同时保留 BM25 和向量检索？

**简单**　**BM25 擅长匹配原词，向量检索擅长识别不同说法里的相同含义，两路能补回对方漏掉的证据。**

比如用户问“E104，钱扣了但订单没出来”。错误码适合按词查，后半句可能对应文档里的“支付成功但建单失败”。两路都在授权范围内检索，再按片段 ID 去重、融合排名。

我会看两路各自多找回了哪些正确片段，再看融合后的前几条是否更准。只有延迟增加、答案没改善，就不用保留双路。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick12"></a>

### 12 · 两路召回用 RRF 融合，为什么不直接把分数相加？

**中等**　BM25 和余弦分数的尺度不同，直接相加会让数值较大的一路占优。RRF 将各路从 1 开始的名次 r 转成 1/(k+r) 再累加。它会丢掉分差，有标注数据时应与校准后的加权融合对照。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · RRF 公式与 rank_constant](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[Milvus 工程示例 · 多向量检索与 RRFRanker](https://milvus.io/docs/zh/multi-vector-search.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick13"></a>

### 13 · 粗排后为什么还要用 Cross-Encoder？

**简单**　**粗排先缩小候选范围，Cross-Encoder 再把问题和候选片段放在一起，判断细节条件是否匹配。**

比如问“已拆封的耳机能退吗”，两段退货政策都可能被召回，但一段只适用于未拆封商品。交叉编码器能让问题和段落中的词直接交互，给每个问答对重新打分。

逐对计算代价高，所以只重排少量候选。正确条款压根没被召回时，应该先查召回链路。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick14"></a>

### 14 · 预训练重排模型的目标与业务不一致，如何验证效果？

**困难**　固定同一批候选，让业务人员标注相关程度，特意放入同产品不同版本的难例。对比原排序与重排的 nDCG@10、首条正确率及延迟，分开看长尾类别。若关键业务退步，可保留原排序或做领域训练。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[Milvus 技术实践 · 向量图 RAG 两阶段重排](https://milvus.io/zh/blog/improving-vector-graph-rag-with-two-stage-jev-reranking.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick19"></a>

### 19 · 检索到两段相互矛盾的材料，模型该信哪段？

**中等**　**冲突证据要先判断适用范围，再比较来源权威性，检索分数只能说明内容相关。**

例如两份材料分别说“七天可退”和“拆封后不可退”。先确认是不是同一种商品、同一地区、同一生效期。若第二条是该商品的明确例外，就应同时说明一般规则和例外，再确认用户是否拆封。

如果两份有效文件在同一范围内确实相互矛盾，按业务规定的来源优先级处理。没有裁决依据时列出冲突原文，交给规则负责人确认。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[知识冲突实验 · 外部证据与参数记忆](https://arxiv.org/html/2305.13300v1)（正文选读）实验中，外部材料与模型已有知识冲突时，模型并不总能遵循给定材料。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

<a name="pick20"></a>

### 20 · 知识库更新后，怎样判定旧内容应该失效？

**中等**　**旧内容何时失效由业务生效规则决定，上传时间只能说明系统何时收到它。**

比如 6 月 20 日上传一份 7 月 1 日生效的新政策。两版先同时建索引，用稳定的来源 ID 关联，按业务日期过滤。6 月的订单可能仍适用旧版，不能上线新版就把旧条款全部删掉。

换版时检查检索结果和答案缓存。撤销权限则必须立即拦截访问，即使物理索引还没清理完，也不能继续返回旧内容。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LangChain v0.3 · 来源 ID、强制更新与过期清理](https://github.com/langchain-ai/langchain/blob/v0.3/libs/core/langchain_core/indexing/api.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

## 为什么要用 Agent

从业务收益讲到架构选择，再给出停止条件和对照实验。

<a name="pick89"></a>

### 89 · 正常查询也能取数，数据分析 Agent 增加了什么价值？

**中等**　例如业务人员原来要描述口径、等人写 SQL、再改筛选条件。让助手负责澄清和查询后，用同一批需求比较从提问到拿到正确结果的时间，同时检查错误率和人工介入率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)
- 开源实现　[LangChain 数据库工具](https://github.com/langchain-ai/langchain-community/blob/main/libs/community/langchain_community/utilities/sql_database.py)
- 论文与评测　[BIRD](https://arxiv.org/abs/2305.03111)（摘要）真实数据库上的文本转 SQL 需考虑值与业务知识。
- 国内开发实践　[飞致云 SQLBot](https://github.com/dataease/SQLBot/blob/main/README.md)

[58 同城 · 牛客 · 帖子](https://www.nowcoder.com/discuss/941138590514356224?sourceSSR=post)

<a name="pick129"></a>

### 129 · 工作流和 Agent 循环怎么分工？

**简单**　**工作流规定必须经过哪些步骤，Agent 在授权范围内决定某一步具体怎么做。**

比如用户说“少收到一件货”。身份核验、退款额度和审批由工作流控制。调查环节可以让 Agent 先查包裹，再根据拆单情况决定查出库记录，还是请用户补充信息。它只能读数据，交回判断、证据和未确认项，不能直接退款。

我会把常见情况留给规则。如果第二个包裹明确还在运输，直接展示物流即可。只有记录矛盾、需要临时选择调查路径时，才值得多花几轮模型调用的时间和费用。到达调查上限仍缺证据，就转人工。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

<a name="pick3"></a>

### 3 · ReAct 的三个环节在代码里分别传什么？

**简单**　**ReAct 的一次循环里，模型根据目标和已有观察做判断，执行器接收动作和参数，环境返回的结果成为下一轮的观察。**

原论文的示例用 Thought、Action、Observation 三段文本串起这个过程。现在用工具调用接口实现时，可以只交换结构化的动作和结果，不要求模型输出内部推理文本。

比如查订单 A17，模型请求调用 get_shipping，参数是订单号 A17，调用 ID 是 c1。程序校验并执行后，把“尚未揽收”连同 c1 交回模型。若查询超时，就返回超时错误。前者能解释物流进度，后者只能说明还没查到。工具调用接口负责传递动作，拿结果继续决策才构成循环。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick8"></a>

### 8 · Agent 在几条路径之间来回震荡，怎么处理？

**中等**　**判断 Agent 是否在原地打转，关键看它重复动作时有没有获得新证据或推进任务。**

比如先查订单、再查物流，接着又用同样的参数查同一张订单。程序可以比较最近几轮的工具名、规范化参数和关键业务状态。若物流单号一直缺失，就直接指出缺口，要求换数据源或向用户确认。

轮询异步任务也会重复请求。只要还在约定的等待期内，就按间隔轮询。超过截止时间或重规划次数上限再停止，并保留已查到的结果。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

<a name="pick7"></a>

### 7 · Agent 怎么判断分析已经结束？

**简单**　**分析是否完成取决于证据能否支撑用户要的结论。开放式任务还要判断，再查一步有没有可能改变决策。**

比如用户问“接口慢在哪”，一条请求耗时 3 秒，其中 2.8 秒在等数据库连接，已经能解释这条请求。但如果用户要决定是否扩容，就值得再查连接为什么被占住。慢查询和连接池容量不足，对应的处理方案不同。

每次继续查之前，我会先想清楚，什么结果会让我改建议？如果结果不会改变建议，关键风险也已核实，就可以收尾。若仍有可能推翻结论的证据没拿到，预算却用完了，就明确标为未验证，说明还缺什么。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

<a name="pick1"></a>

### 1 · 风控归因为什么拆成三级 Agent？单层做不到吗？

**困难**　如果三级分别负责定位异常指标、按维度下钻、核对原始证据，每层都有可验收的产物，就值得试。用同一批已知根因的案例和单 Agent 对照，看定位准确率、证据覆盖率、耗时和成本，收益小就合并。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[Multi-Agent Design · 提示与协作拓扑](https://arxiv.org/html/2502.02533v1)（正文选读）研究同时考察提示与拓扑，比较分工方式时应控制其他配置。
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

<a name="pick59"></a>

### 59 · 单 Agent 与多 Agent 怎样做对照评测？

**困难**　同一批任务、模型和工具下，一组控制总 token 或费用，另一组比较固定时间内的效果。分别统计完成率、重复工作、协调失败和尾延迟。按任务是否能并行拆解分组，避免只报平均值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 工具能调用，操作就安全吗

区分模型选工具、协议接入、参数校验和业务授权。

<a name="pick36"></a>

### 36 · MCP、Function Calling、Skills 有什么区别？

**简单**　**Function Calling 让模型表达要调什么，MCP 让应用找到并调用外部工具，Skill 则告诉助手一类任务该怎么做。**

比如做代码审查，Skill 给出检查步骤，宿主通过 MCP 发现读取变更的工具，再把工具定义交给模型。模型选定工具和参数后，仍由宿主检查权限并发起请求。三者可以组合，也可以单独使用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[Qwen-Agent · MCPManager 服务连接与工具包装](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/tools/mcp_manager.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

<a name="pick33"></a>

### 33 · MCP 客户端和服务端从发现到调用如何交互？

**简单**　**MCP 客户端先按协议版本确认能力，再用 tools/list 发现工具，用 tools/call 提交调用。**

先确认版本。2026-07-28 版取消初始化握手，每次请求带版本和客户端能力，可先用 server/discover。授权后分页读取 tools/list，选择并校验参数，再用 tools/call 执行。旧版则先完成 initialize 和初始化通知。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 握手与请求元数据变更](https://modelcontextprotocol.io/specification/2026-07-28/changelog)
- 开源实现　[MCP Python SDK · discover、initialize 和工具调用](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/session.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

<a name="pick34"></a>

### 34 · 接入上百个 MCP 工具，如何选择候选？

**困难**　先按当前身份和业务域缩小允许工具集合，再按名称、描述和使用场景选少量候选。只加载入选工具的详细参数，保留重新检索入口。分开测正确工具能否进入候选、最终选中率和参数正确率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 按需发现工具](https://www.anthropic.com/engineering/advanced-tool-use)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

<a name="pick39"></a>

### 39 · 模型给出的工具调用格式或参数类型不合法，怎么办？

**简单**　**不合法的工具请求必须在执行前拦下，只把可修正的错误交回模型重试。**

执行前解析结构并按模式检查必填字段、类型和取值。失败时返回字段级错误，让模型有限次数修正。缺少只有用户知道的信息应追问。格式合法后仍需校验业务权限与当前状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick80"></a>

### 80 · 工具参数通过 JSON Schema 后，为什么仍不能直接执行？

**简单**　**JSON Schema 能判断参数是否符合声明，不能证明当前用户有权执行这笔操作。**

例如别人的订单号也可能完全符合格式。退款前，服务端还要核对订单归属、可退金额和实时订单状态，不能信任模型自己填的身份。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick79"></a>

### 79 · 维修手册夹带跳过审批的指令，只改系统提示词够吗？

**简单**　**不够，维修手册能提供操作知识，却没有批准操作的权限。**

即使模型采信了手册里“跳过审批”的文字，执行器也要从可信系统核对当前用户、维修对象和审批记录。缺少有效审批就拒绝执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick473"></a>

### 473 · 人工审批被驳回或超时，任务怎样继续？

**中等**　持久化待审批动作、参数摘要、有效期和任务版本。驳回后结束或按反馈调整，超时默认保持未授权。LangGraph 恢复时会从当前节点开头重跑，最好将写操作放到审批通过之后并独立去重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

## 长对话里怎样保住关键事实

区分会话历史、任务状态和长期偏好，指出哪些字段必须能回查。

<a name="pick22"></a>

### 22 · 对话超过一百轮，怎么限制 token 消耗？

**简单**　**我会按每次请求的 token 预算组织上下文，再用整个会话的累计用量控制总成本。**

比如窗口有 32k，预留 4k 给回答，系统指令和工具定义占 6k，历史、当前问题与检索结果加起来最多可用 22k。一次工具调用返回的大日志就可能用完这部分空间。

我会保留当前目标、用户修正和最近完整的调用记录，早期内容用带原文引用的摘要，日志按需取片段。每轮再记录输入、输出和摘要成本，避免为了节省历史开销反而频繁重写摘要。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick23"></a>

### 23 · 压缩提示词怎么写？漏掉关键信息怎么补救？

**中等**　提示中要求按目标、硬约束、已确认事实、未决项和原文位置输出，缺失写未知。订单号等关键字段另存结构化状态。压缩后比对必填字段，漏项按引用回读原文再生成。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick21"></a>

### 21 · 主 Agent 给子 Agent 传上下文，摘要丢字段怎么办？

**中等**　订单号、币种、授权范围这类必填项单独传，摘要只交代背景。子任务启动前校验字段和版本，缺值时按引用回查原记录。测试时把关键字段放到长对话中间，检查交接前后是否一致。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI Agents SDK · 转交与输入过滤](https://openai.github.io/openai-agents-python/handoffs/)
- 开源实现　[OpenAI Agents SDK · HandoffInputData 和 input_filter](https://github.com/openai/openai-agents-python/blob/main/src/agents/handoffs/__init__.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

<a name="pick28"></a>

### 28 · 新开会话时直接恢复旧会话，可能遇到什么问题？

**简单**　**新会话默认应有独立的任务状态，否则上次的临时指令、权限和未完成动作都可能被误当成当前意图。**

比如上一段对话停在“是否确认取消订单”，新对话里用户只说“好的”。直接恢复旧线程，系统就可能把一句普通回应错误地解释成取消授权。

我会让新线程只读取允许跨会话复用的偏好。用户明确要继续旧任务时，再定位原任务，复核身份、订单状态和待确认动作，确认仍然有效后才继续。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick26"></a>

### 26 · 历史中有类似对话，怎样决定复用旧方案还是换新方案？

**中等**　把历史方案当候选，先对照目标、环境、版本与执行权限。若前提一致且之前有成功证据，可复用步骤并重新检查关键状态。若用户约束变化或历史方案曾失败，只保留相关经验，重新规划。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Generative Agents · 记忆、反思与规划](https://arxiv.org/html/2304.03442v1)（正文选读）论文用相关性、时近性与重要性组织记忆，具体权重需要按任务验证。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

<a name="pick139"></a>

### 139 · 长期记忆更新应该覆盖旧值还是追加？

**中等**　当前偏好可以更新为新值，历史事件应按发生时间追加。对需要追溯的变更，可在授权范围内记录来源、旧值与生效时间。用户明确要求删除时按删除策略处理，不能靠历史表继续复用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 多 Agent 同时工作

把并行的收益与资源争用、写入冲突和故障恢复一起讲。

<a name="pick72"></a>

### 72 · 多个 Agent 的上下文和状态该共享还是通过消息传递？

**中等**　大文件存一份，消息传地址和版本。跨角色交接只发目标、输入引用和验收条件。共享状态里，证据列表可按来源去重合并，最终决策指定一个写入者，避免两条分支互相覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick71"></a>

### 71 · 多 Agent 并行时会争哪些资源，如何隔离？

**中等**　先区分容量争用和写冲突。模型配额按租户限流，连接池给交互请求预留容量，文件按任务分工作区。同一订单的变更按订单号串行化。观察排队时间和限流率再调并发。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[Kubernetes client-go · workqueue.Get 和 Done](https://github.com/kubernetes/client-go/blob/master/util/workqueue/queue.go)
- 论文与评测　[Borg · 集群调度与资源利用](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/)（摘要）研究讨论准入控制和资源调度，智能体服务还需按实际负载设预算。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick73"></a>

### 73 · 多个 Agent 同时修改同一文件，如何避免冲突？

**中等**　每个任务从同一基线创建独立分支和 worktree，分别提交补丁。集成时逐个合并，冲突交给文件负责人。即使文本能自动合并，也要跑联合测试，例如一方改函数签名，另一方新增了旧签名调用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git · 多工作树和分支](https://git-scm.com/docs/git-worktree)
- 开源实现　[Git · add_worktree](https://github.com/git/git/blob/master/builtin/worktree.c)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick74"></a>

### 74 · 子 Agent 挂掉后，怎么让总任务继续？

**困难**　调度器保留成功分支的输出，先跑无依赖的任务。挂掉的分支若只做查询就限次重试，若已发起扣款则先核对回执。必要输入缺失时阻塞下游，可选输入缺失时注明覆盖范围再交付。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick474"></a>

### 474 · 多个 Agent 产出相互冲突的结论，如何仲裁？

**困难**　先把争议拆成可验证的断言。代码结论跑测试，订单状态查权威系统，主观质量按明确评分表盲评并交换展示顺序。证据仍不足时保留分歧，涉及高风险决策就交人工裁定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

## 模型升级后到底有没有变好

先定义成功，再找可复现的反例，最后决定是否发布。

<a name="pick57"></a>

### 57 · 换了更强的模型，任务完成率反而下降，怎么定位？

**困难**　固定工具、数据和任务预算，用相同输入回放新旧模型。对齐第一次决策差异，依次检查工具选择、参数格式、上下文截断和停止条件。若模型本身没错，再查适配器与评测器是否兼容。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 智能体分步评估](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick142"></a>

### 142 · Agent 任务完成率的分母和分子怎么算？

**简单**　**任务完成率等于预算内通过全部必需验收条件的任务数除以有效任务总数。**

分母为预先界定的有效任务实例，分子为预算内满足全部必要条件的实例。一次任务内部重试不重复计数。超时与系统异常要按预设规则计入失败或另列，公开排除数量与原因。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[魔搭 EvalScope · 失败样本处理](https://evalscope.readthedocs.io/zh-cn/latest/get_started/basic_usage.html)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

<a name="pick51"></a>

### 51 · 如何设计 Agent 的评测集并维护 Golden Set？

**中等**　从真实任务按流量、难度和风险分层取样，补齐拒答、改口与工具失败。每例固定环境、预期最终状态和禁止动作。黄金集双人复核、版本化冻结，线上新故障先进入回归集，避免边调参数边改考卷。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick52"></a>

### 52 · AI 生成的评测数据如何保证质量和覆盖度？

**中等**　用业务场景和行为类型组成覆盖矩阵，按缺口生成样本。自动去重、校验引用和答案可判定性，再分层人工抽检。保留独立的真实请求集，观察合成集的提升能否迁移到线上问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick55"></a>

### 55 · 如何用模型辅助人工评测，关注哪些指标？

**中等**　用明确量表和正反例让模型预评，输出分项分数与可核查证据。对争议、临界和高风险样本做人工盲审。按类别比较与专家的一致率、漏判和误判，定期复查裁判漂移。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[FastChat · 单答评分与成对比较](https://github.com/lm-sys/FastChat/blob/main/fastchat/llm_judge/common.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick58"></a>

### 58 · 怎样证明提升来自运行时，而非换模型或测试集泄漏？

**困难**　锁定模型版本、提示和工具环境，只切换运行时，在未参与调优的任务上重复测试。按来源与时间隔离近重复样本，记录每次调用和预算。若运行时自带提示差异，需单列其贡献或说明无法分开。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick144"></a>

### 144 · 线上 Bad Case 怎样自动发现并反哺迭代？

**困难**　线上先用超时、重复调用、用户纠正和异常转人工筛候选，保留脱敏轨迹。按首次错误节点聚类，人工确认后转成可复现用例。修复后同时跑目标案例和独立回归集，再观察线上复发率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 改会议时间时用户又改了主意

同一篇 vivo 面经中的连续追问。用版本变化检查计划、授权和评测设计。

<a name="pick433"></a>

### 433 · 三场复盘会要把最长的移到周四并避开客户会，先调哪些工具？

**中等**　先查三场复盘的起止时间和时区，按实际时长选最长者。用组织者、参会人及客户会所在日历查周四忙闲，找足够长的连续空档。展示改期影响，确认后再提交更新。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Calendar 空闲](https://developers.google.com/calendar/api/v3/reference/freebusy/query)
- 开源实现　[Calendar API 描述](https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/calendar.v3.json)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick436"></a>

### 436 · 存在依赖且用户会中途改主意，DAG 和状态机各管什么？

**困难**　DAG 表达某版计划的依赖与可并行步骤，状态机管理运行、等待、取消和补偿。用户改目标后生成新版依赖图，标记受影响节点。旧任务的迟到结果只进历史，不能推进新计划。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick434"></a>

### 434 · 用户把周四改成周五，迟到的周四查询结果还要吗？

**中等**　复用仍有效的会议列表和参会人，把周四的候选时间作废，新结果须匹配当前计划版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Calendar](https://developers.google.com/calendar/api/v3/reference/events/update)
- 开源实现　[Calendar API 描述](https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/calendar.v3.json)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick435"></a>

### 435 · 用户确认一小时的会议后，组织者改成了九十分钟，能直接更新吗？

**困难**　不能直接改。会议从 60 分钟变为 90 分钟会影响空档和确认范围。重新读取事件，按新时长查冲突，展示差异再次确认，提交时用版本条件防止并发覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Calendar 版本](https://developers.google.com/calendar/api/guides/version-resources)
- 开源实现　[Calendar API 描述](https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/calendar.v3.json)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick438"></a>

### 438 · 只比对工具序列和只检查最终状态分别会漏掉什么？

**中等**　只比调用序列会误杀不同但正确的路径，也可能放过参数错误。只看最终状态可能漏掉中途越权或不必要操作。应检查目标状态、必要先后关系、禁止动作和实际副作用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick439"></a>

### 439 · 如何重复测试用户确认后组织者突然改时长的场景？

**中等**　把确认前的日程和资源状态保存为快照，在确认后按固定事件顺序注入时长变更。断言旧确认失效、重新检查冲突并请求确认。每轮重置日程，核查没有重复创建或覆盖更新。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick440"></a>

### 440 · 任务分组下微平均和宏平均为什么可能改变排名？

**中等**　微平均先汇总所有成功数与样本数，大组影响更大。宏平均先算各组成功率再等权平均。若模型在大组进步、小组退化，两项可能反向变化。发布前应选定主要口径和关键组最低要求。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick441"></a>

### 441 · 三组样本量为 80、10、10，成功数从 76、7、6 变成 79、8、3，应该发布吗？

**困难**　总成功率从 89% 升到 90%，三组等权平均却从约 75% 降至 69.6%。第三组从 60% 跌至 30%，每组只有十例的部分波动较大。先核查第三组风险和失败原因并补样，再决定放量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick442"></a>

### 442 · 模型和工具描述一起换了，回归预算有限如何归因？

**困难**　优先回放新旧版本结果不一致的样本，补测旧模型配新描述、新模型配旧描述，形成四组。分别估计单因素和交互影响，再用随机留出样本确认，避免把差异样本的结论外推到全部流量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 编码助手如何证明自己改对了

把代码定位、测试环境、独立验收和工具对照串起来。

<a name="pick67"></a>

### 67 · 拿到线上报错日志，代码问答 Agent 能定位 Bug 吗？

**中等**　先匹配发布版本和调用栈，再检索关联代码与变更。用最小复现验证假设，证据不足时只给候选位置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 历史](https://git-scm.com/docs/git-log)
- 开源实现　[Git grep](https://github.com/git/git/blob/master/builtin/grep.c)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

<a name="pick62"></a>

### 62 · 举一个 Harness 设计不当导致的问题，如何排查？

**中等**　可用测试在错误目录运行作例子。核对工作目录、命令和实际执行的用例数，再固定项目根目录，零用例时阻止通过。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932016298563809280?sourceSSR=post)

<a name="pick65"></a>

### 65 · 团队使用不同 Coding Agent，如何统一开发规范？

**简单**　**跨工具统一开发规范，靠的是共享规则和同一套自动验收。**

维护一份版本化团队规则，按不同助手的指令加载方式生成对应入口。用同一个小改动检查各工具能否找到命令和目录限制。格式、测试和依赖边界由 CI 再验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Codex 项目指令](https://developers.openai.com/codex/guides/agents-md/)
- 开源实现　[Pi Session](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/src/core/agent-session.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

<a name="pick66"></a>

### 66 · 如何评价 Agent 生成的代码质量？

**中等**　先用独立于生成过程的测试验证需求，再检查回归、越权和无关改动。用相同仓库快照对比任务通过率与人工返工时间，防止改弱测试也被算作成功。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

<a name="pick70"></a>

### 70 · 同一模型在不同编程工具里，怎样对比效果？

**困难**　比较实际输入文件、系统指令、检索范围、工具权限和重试预算。用同一仓库快照与验收测试复跑，才能区分工具差异和随机波动。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 保险理赔出了错，谁来兜底

同一篇小米面经中的连续追问。说清模型、规则引擎和人工复核各自承担什么责任。

<a name="pick85"></a>

### 85 · 设计保险理赔 Agent，工具依赖如何安排？

**困难**　先核验身份和保单，再抽取材料并检查完整性。责任认定后交给规则引擎计算，审批通过才能发起支付。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

<a name="pick86"></a>

### 86 · 理赔资料不全，Agent 怎样引导用户补交？

**中等**　对照险种要求生成缺失清单，解释每份材料的用途和要求。保存已通过项，补交后只重查受影响部分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Pydantic · 字段与模型级校验](https://docs.pydantic.dev/latest/concepts/validators/)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

<a name="pick87"></a>

### 87 · 理赔人多轮对话中修改了说法，已有结论怎么办？

**困难**　保留前后版本和证据，标记依赖旧事实的结论失效。从受影响的节点重算，重大矛盾交人工核实。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

<a name="pick88"></a>

### 88 · 理赔金额算错了，怎么校验和兜底？

**困难**　模型只提取金额、币种和单据位置。计算服务按保单版本处理免赔额、比例、限额及舍入。用零赔付、刚过免赔额和触及上限三类样例复核。差额解释不清时暂停支付并转人工。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python Decimal](https://docs.python.org/3/library/decimal.html)
- 开源实现　[CPython Decimal](https://github.com/python/cpython/blob/main/Lib/_pydecimal.py)
- 论文与评测　[Decimal 测试](https://github.com/python/cpython/blob/main/Lib/test/test_decimal.py)（测试选读）检查精度、舍入与异常。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)
