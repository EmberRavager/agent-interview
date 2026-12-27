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

先标记结果待确认，按调用前保存的业务键查工单。已创建就补记回执。查不到可能是同步延迟，只有下游保证幂等且仍在有效期内，才用原键重试。否则先对账。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick40"></a>

### 40 · 工具调用三秒还没返回，超时时间怎么定？

结合下游延迟分布、任务剩余预算和用户时限设置超时。超时后先分辨是否已有副作用，再决定查询、降级或重试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick47"></a>

### 47 · 怎么设计进程崩溃后仍可恢复的状态机？

持久化当前步骤、输入、执行意图和结果。按条件推进状态，重启后跳过完成项，对执行结果未明的步骤先查证。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick43"></a>

### 43 · Worker 进程崩溃后，Lease 怎么处理？

正常退出时主动释放租约。进程崩溃后等待租约失效，再由其他节点原子接管并更新代次，旧进程恢复后不得继续写入。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick44"></a>

### 44 · Fencing Token 怎么避免新旧 Worker 相互覆盖？

每次接管都分配更大的代次。提交时由存储端在同一事务内核对当前代次并写入，旧代次被拒绝。外部工具若不检查代次，仍要单独做幂等。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick46"></a>

### 46 · 能保证同一时刻只有一个 Worker 在构建吗？

租约失效时新旧进程可能短暂重叠。可隔离构建目录并限制只有当前持有者能发布结果，避免把独占提交误当独占计算。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick42"></a>

### 42 · Reconcile 怎么把异常任务恢复到正确状态？

比较持久化的目标状态、已完成步骤和外部实际结果。只补做缺失动作，重复执行协调过程也应得到一致结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 检索有结果，回答却错了

先定位证据在哪一层丢失，再解释每次增加检索复杂度能换来什么。

<a name="pick18"></a>

### 18 · RAG 召回差时，排查顺序是什么？

选一批漏答问题，先确认原文存在且解析没有丢失，再检查块边界和权限。用精确搜索排除近似索引误差，随后对比原查询与改写、各路候选和最终排序，定位正确证据第一次消失的位置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/abs/2309.15217)（摘要）
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick17"></a>

### 17 · 项目里的 chunk size 是怎么定的？

先从业务问题反推最小完整证据是句子、条款还是一节。用实际分词器统计长度，固定检索器和最终输入预算，比较几档块长和重叠量。按证据命中、答案质量与索引成本选择。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick11"></a>

### 11 · 为什么同时保留 BM25 和向量检索？

料号、错误码适合按词找，口语改写更依赖语义。两路在相同权限范围内召回，以文档片段 ID 合并。先分别测独有命中，再比较融合后前几条的相关性和额外延迟，收益小的场景可以只走一路。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/abs/2210.11934)（摘要）
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick12"></a>

### 12 · 两路召回用 RRF 融合，为什么不直接把分数相加？

BM25 和余弦分数的尺度不同，直接相加会让数值较大的一路占优。RRF 将各路从 1 开始的名次 r 转成 1/(k+r) 再累加。它会丢掉分差，有标注数据时应与校准后的加权融合对照。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · RRF 公式与 rank_constant](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/abs/2210.11934)（摘要）
- 国内开发实践　[Milvus 工程示例 · 多向量检索与 RRFRanker](https://milvus.io/docs/zh/multi-vector-search.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick13"></a>

### 13 · 粗排后为什么还要用 Cross-Encoder？

双塔能预计算文档向量，适合从大库快速取候选。交叉编码器让问题和片段一起参与注意力计算，能再判断限定条件是否吻合。逐对推理成本高，只对有限候选评分，也救不回第一阶段漏掉的证据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/abs/2104.08663)（摘要）
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick14"></a>

### 14 · 预训练重排模型的目标与业务不一致，如何验证效果？

固定同一批候选，让业务人员标注相关程度，特意放入同产品不同版本的难例。对比原排序与重排的 nDCG@10、首条正确率及延迟，分开看长尾类别。若关键业务退步，可保留原排序或做领域训练。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/abs/2104.08663)（摘要）
- 国内开发实践　[Milvus 技术实践 · 向量图 RAG 两阶段重排](https://milvus.io/zh/blog/improving-vector-graph-rag-with-two-stage-jev-reranking.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick19"></a>

### 19 · 检索到两段相互矛盾的材料，模型该信哪段？

先核对适用对象、版本和生效时间，排除场景不同导致的表面冲突。再按业务定义的权威来源优先级取证。两条同等有效又相互冲突时，列出原文与差异，请求澄清，相关性分数不能裁决事实。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[知识冲突实验 · 外部证据与参数记忆](https://arxiv.org/abs/2305.13300)（摘要）
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

<a name="pick20"></a>

### 20 · 知识库更新后，怎样判定旧内容应该失效？

区分内容被替代、删除和历史版本仍有效三种情况。用稳定来源 ID 跟踪版本和生效区间，新版本可检索后再清理失效片段与缓存。历史查询按指定日期读取，权限撤销立即生效。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LangChain v0.3 · 来源 ID、强制更新与过期清理](https://github.com/langchain-ai/langchain/blob/v0.3/libs/core/langchain_core/indexing/api.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/abs/2310.03214)（摘要）
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

## 为什么要用 Agent

从业务收益讲到架构选择，再给出停止条件和对照实验。

<a name="pick89"></a>

### 89 · 正常查询也能取数，数据分析 Agent 增加了什么价值？

例如业务人员原来要描述口径、等人写 SQL、再改筛选条件。让助手负责澄清和查询后，用同一批需求比较从提问到拿到正确结果的时间，同时检查错误率和人工介入率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[58 同城 · 牛客 · 帖子](https://www.nowcoder.com/discuss/941138590514356224?sourceSSR=post)

<a name="pick129"></a>

### 129 · 工作流和 Agent 循环怎么分工？

把身份核验、写入和最终验收等固定步骤放入工作流，将需要根据观察选择工具的局部任务交给智能体。为循环规定输入、允许动作和退出条件，输出经校验后回到主流程。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/abs/2210.03629)（摘要）
- 国内开发实践　[字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

<a name="pick3"></a>

### 3 · ReAct 的三个环节在代码里分别传什么？

代码里先把目标、历史观察和工具定义交给模型，接收工具名、参数和调用 ID。运行时验证后执行，把结果或错误按 ID 写回消息，再由模型选择下一步。无需把私有推理过程当作消息协议。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/abs/2210.03629)（摘要）
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick8"></a>

### 8 · Agent 在几条路径之间来回震荡，怎么处理？

对每一步记录节点、规范化参数和关键状态。重复走同一条边且没有新证据，才判断可能在振荡。先反馈失败原因并换策略，再限制重规划次数。正常轮询要有单独的截止时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/abs/2303.11366)（摘要）
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

<a name="pick7"></a>

### 7 · Agent 怎么判断分析已经结束？

先定义可观察的结束条件。例如排查类任务需给出根因证据和验证结果。模型提出完成后由程序检查必填结果。达到步数或成本上限属于中止，返回已完成部分和仍缺的证据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）
- 国内开发实践　[字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

<a name="pick1"></a>

### 1 · 风控归因为什么拆成三级 Agent？单层做不到吗？

先解释归因要协调哪些独立证据。只有编排、领域分析和复核各有清晰职责，且对照实验显示收益时才保留三级，否则合并。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

<a name="pick59"></a>

### 59 · 单 Agent 与多 Agent 怎样做对照评测？

给两套方案同样的任务、工具权限和总预算，重复测量完成率、耗时和成本。单列交接错误和并行带来的收益。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 工具能调用，操作就安全吗

区分模型选工具、协议接入、参数校验和业务授权。

<a name="pick36"></a>

### 36 · MCP、Function Calling、Skills 有什么区别？

模型用 Function Calling 表达调用意图，应用可通过 MCP 发现和调用外部工具。Skill 封装某类任务的步骤与资源，例如按团队规范审查代码。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

<a name="pick33"></a>

### 33 · MCP 客户端和服务端从发现到调用如何交互？

确认服务能力后用 tools/list 获取工具和参数定义。选择工具后校验权限与参数，再通过 tools/call 调用，并分别处理协议错误和工具执行失败。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

<a name="pick34"></a>

### 34 · 接入上百个 MCP 工具，如何选择候选？

先按权限和任务筛选少量候选，再加载完整的参数说明。用标注样本检查正确工具是否入选，必要时扩大检索范围。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

<a name="pick39"></a>

### 39 · 模型给出的工具调用格式或参数类型不合法，怎么办？

执行前校验名称和输入结构，把具体字段错误返回给模型做有限次修正。仍不合法就停止调用，避免带错参数执行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick80"></a>

### 80 · 工具参数通过 JSON Schema 后，为什么仍不能直接执行？

格式正确只说明数据形状合规。服务端仍要验证资源归属、金额上限和当前业务状态，例如用户不能靠传入别人的订单号申请退款。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick79"></a>

### 79 · 维修手册夹带跳过审批的指令，只改系统提示词够吗？

外部手册只能作为资料。执行层必须独立检查权限和审批状态，模型即使误读文本也不能绕过业务规则。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick473"></a>

### 473 · 人工审批被驳回或超时，任务怎样继续？

将拒绝与超时分别持久化，禁止原动作执行。可以修改方案后重新申请，或结束并保留未完成原因。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

## 长对话里怎样保住关键事实

区分会话历史、任务状态和长期偏好，指出哪些字段必须能回查。

<a name="pick22"></a>

### 22 · 对话超过一百轮，怎么限制 token 消耗？

先按 token 给系统约束、工具结果和回复留出预算，再保留最近的完整交互。更早的内容按任务阶段总结，把目标、用户修正和未完成项单独保存。需要原始数字或措辞时按消息 ID 回查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/abs/2310.08560)（摘要）
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick23"></a>

### 23 · 压缩提示词怎么写？漏掉关键信息怎么补救？

要求按目标、已确认事实、未决问题、来源分栏，不推测缺失值。用已知关键字段校验摘要，失败时回读原文。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

<a name="pick21"></a>

### 21 · 主 Agent 给子 Agent 传上下文，摘要丢字段怎么办？

把任务 ID、约束和必需参数放在有校验的结构化字段里。摘要只传背景，必填项缺失时回读原记录。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

<a name="pick28"></a>

### 28 · 新开会话时直接恢复旧会话，可能遇到什么问题？

旧线程可能带入过期偏好、未完成的工具调用或已撤销的权限。新任务使用新线程，仅按授权检索必要长期事实。用户明确继续旧任务时，先复核身份、外部状态和待处理动作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

<a name="pick26"></a>

### 26 · 历史中有类似对话，怎样决定复用旧方案还是换新方案？

把历史方案当候选，先对照目标、环境、版本与执行权限。若前提一致且之前有成功证据，可复用步骤并重新检查关键状态。若用户约束变化或历史方案曾失败，只保留相关经验，重新规划。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Generative Agents · 记忆、反思与规划](https://arxiv.org/abs/2304.03442)（摘要）
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

<a name="pick139"></a>

### 139 · 长期记忆更新应该覆盖旧值还是追加？

当前偏好可以更新为新值，历史事件应按发生时间追加。对需要追溯的变更，可在授权范围内记录来源、旧值与生效时间。用户明确要求删除时按删除策略处理，不能靠历史表继续复用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 多 Agent 同时工作

把并行的收益与资源争用、写入冲突和故障恢复一起讲。

<a name="pick72"></a>

### 72 · 多个 Agent 的上下文和状态该共享还是通过消息传递？

各自保存私有推理所需的任务状态，跨任务只传必要输入与产物。共享事实统一版本管理，避免复制整段会话。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick71"></a>

### 71 · 多 Agent 并行时会争哪些资源，如何隔离？

常见竞争包括模型配额、CPU、数据库连接和文件。按任务分配工作区，用并发限制和配额控制共享资源。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick73"></a>

### 73 · 多个 Agent 同时修改同一文件，如何避免冲突？

使用独立工作区和同一基线生成变更，再由协调者串行合并。发现版本冲突就重新计算补丁并运行测试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick74"></a>

### 74 · 子 Agent 挂掉后，怎么让总任务继续？

持久化子任务进度并设置超时。独立分支继续执行，失败分支从安全边界重派，缺少必需产物时暂停依赖步骤。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick474"></a>

### 474 · 多个 Agent 产出相互冲突的结论，如何仲裁？

对齐任务版本和证据来源，先用确定性检查裁决事实。证据仍冲突就保留分歧并升级处理。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

## 模型升级后到底有没有变好

先定义成功，再找可复现的反例，最后决定是否发布。

<a name="pick57"></a>

### 57 · 换了更强的模型，任务完成率反而下降，怎么定位？

固定测试集和工具版本，对同一批失败任务比较新旧轨迹的首次分歧。先看工具选择、参数格式和停止时机，再单独替换可疑配置复测，按场景报告退化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick142"></a>

### 142 · Agent 任务完成率的分母和分子怎么算？

先定义有效任务集合及成功条件，再按任务 ID 去重。明确超时、取消与人工接管如何计入。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

<a name="pick51"></a>

### 51 · 如何设计 Agent 的评测集并维护 Golden Set？

按任务类型和风险抽样，为每题写验收条件与可接受结果。人工复核并版本化，保留稳定核心集和新增故障集。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick52"></a>

### 52 · AI 生成的评测数据如何保证质量和覆盖度？

要求每题关联可核对的原文和验收条件，过滤近重复与歧义题。按场景抽样人工复核，再用真实故障检查覆盖缺口。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

<a name="pick55"></a>

### 55 · 如何用模型辅助人工评测，关注哪些指标？

用规则检查结构化结果，用评审模型按量表评价开放回答。与人工复核集比较一致率，交换答案顺序测位置偏差，争议样本交回人工。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

<a name="pick58"></a>

### 58 · 怎样证明提升来自运行时，而非换模型或测试集泄漏？

锁定模型、提示和工具版本，只替换运行时。使用未参与开发的独立样本，排查重复数据，配对重复测试并报告差异。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

<a name="pick144"></a>

### 144 · 线上 Bad Case 怎样自动发现并反哺迭代？

从异常、用户纠正和低评分采样，按轨迹聚类归因。人工核实后转成可重放的回归用例。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 改会议时间时用户又改了主意

同一篇 vivo 面经中的连续追问。用版本变化检查计划、授权和评测设计。

<a name="pick433"></a>

### 433 · 三场复盘会要把最长的移到周四并避开客户会，先调哪些工具？

先只读查询复盘列表、时长和相关日历，再用最长会议的参会人与时长找候选空档，确认后改期。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick436"></a>

### 436 · 存在依赖且用户会中途改主意，DAG 和状态机各管什么？

DAG 描述依赖和可并行节点，状态机控制暂停、更正、作废与恢复。更正后重算受影响子图。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick434"></a>

### 434 · 用户把周四改成周五，迟到的周四查询结果还要吗？

复用仍有效的会议列表和参会人，把周四的候选时间作废，新结果须匹配当前计划版本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick435"></a>

### 435 · 用户确认一小时的会议后，组织者改成了九十分钟，能直接更新吗？

旧确认已不覆盖新时长。重新读取日历，校验冲突，向用户展示变更后再次确认。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick438"></a>

### 438 · 只比对工具序列和只检查最终状态分别会漏掉什么？

序列匹配可能误伤等价解法，也可能忽略写入失败。终态检查可能漏掉途中的越权和重复操作。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick439"></a>

### 439 · 如何重复测试用户确认后组织者突然改时长的场景？

用可控日历模拟器，在确认后写入前注入版本变化，断言旧写入被拒绝且系统再次请求确认。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick440"></a>

### 440 · 任务分组下微平均和宏平均为什么可能改变排名？

微平均按全部样本计成功率，宏平均给每组相同权重。大组改善、小组退化时排序可能相反。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick441"></a>

### 441 · 三组样本量为 80、10、10，成功数从 76、7、6 变成 79、8、3，应该发布吗？

微平均从 89% 升到 90%，宏平均从 75% 降到约 69.6%。冲突恢复从 6/10 跌到 3/10。先暂停全量发布，补测这一高风险组，区分稳定退化和小样本波动。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

<a name="pick442"></a>

### 442 · 模型和工具描述一起换了，回归预算有限如何归因？

在高风险样本上交叉测试新旧模型与描述四种组合，定位单因素及交互效应，再按预先设定的门槛放行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 编码助手如何证明自己改对了

把代码定位、测试环境、独立验收和工具对照串起来。

<a name="pick67"></a>

### 67 · 拿到线上报错日志，代码问答 Agent 能定位 Bug 吗？

先匹配发布版本和调用栈，再检索关联代码与变更。用最小复现验证假设，证据不足时只给候选位置。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

<a name="pick62"></a>

### 62 · 举一个 Harness 设计不当导致的问题，如何排查？

可用测试在错误目录运行作例子。核对工作目录、命令和实际执行的用例数，再固定项目根目录，零用例时阻止通过。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932016298563809280?sourceSSR=post)

<a name="pick65"></a>

### 65 · 团队使用不同 Coding Agent，如何统一开发规范？

维护一份版本化规则，按工具同步到各自入口。格式、测试和依赖边界交给 CI 检查，避免仅靠模型遵守。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

<a name="pick66"></a>

### 66 · 如何评价 Agent 生成的代码质量？

先用独立于生成过程的测试验证需求，再检查回归、越权和无关改动。用相同仓库快照对比任务通过率与人工返工时间，防止改弱测试也被算作成功。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

<a name="pick70"></a>

### 70 · 同一模型在不同编程工具里，怎样对比效果？

比较实际输入文件、系统指令、检索范围、工具权限和重试预算。用同一仓库快照与验收测试复跑，才能区分工具差异和随机波动。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 保险理赔出了错，谁来兜底

同一篇小米面经中的连续追问。说清模型、规则引擎和人工复核各自承担什么责任。

<a name="pick85"></a>

### 85 · 设计保险理赔 Agent，工具依赖如何安排？

先核验身份和保单，再抽取材料并检查完整性。责任认定后交给规则引擎计算，审批通过才能发起支付。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

<a name="pick86"></a>

### 86 · 理赔资料不全，Agent 怎样引导用户补交？

对照险种要求生成缺失清单，解释每份材料的用途和要求。保存已通过项，补交后只重查受影响部分。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

<a name="pick87"></a>

### 87 · 理赔人多轮对话中修改了说法，已有结论怎么办？

保留前后版本和证据，标记依赖旧事实的结论失效。从受影响的节点重算，重大矛盾交人工核实。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

<a name="pick88"></a>

### 88 · 理赔金额算错了，怎么校验和兜底？

模型提取字段，规则引擎按保单版本计算。独立复核免赔额、上限和单位，金额不一致时冻结支付并交人工。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)
