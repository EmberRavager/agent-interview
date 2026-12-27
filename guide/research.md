# 回答的技术资料索引

[专题目录](README.md) · [面经出处](sources.md)

每题按四类资料分别核对技术机制、具体实现、研究边界和国内项目的应用方式。论文摘要只支持摘要明确给出的结论。开源实现记录 Git blob ID，可比对同一路径的文件是否已变更。各层资料可能来自同一团队，不能视为四次独立验证。

## 官方文档与工程博客

- [Elastic · RRF 公式与 rank_constant](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)  · #12、#290、#345
- [Lucene 9.12 · BM25 的 k1 与 b](https://lucene.apache.org/core/9_12_0/core/org/apache/lucene/search/similarities/BM25Similarity.html)  · #151、#212
- [Elastic · match_phrase 与 slop](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-match-query-phrase)  · #150、#760
- [Milvus · 向量距离和相似度](https://milvus.io/docs/metric.md)  · #116、#117、#700
- [Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)  · #13、#14、#549
- [BGE-M3 · 三种检索表示](https://bge-model.com/bge/bge_m3.html)  · #147、#542、#606、#749
- [Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)  · #11、#209、#230、#231、#291、#610
- [LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)  · #110、#199、#210、#289、#364、#445、#475、#521、#528、#541、#548、#567、#574、#730、#733、#746、#857、#948、#979
- [LangChain · 递归切分与中文标点](https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter)  · #16、#943
- [Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)  · #169、#576、#736、#737、#738、#980
- [Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)  · #18、#149、#159、#531
- [Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)  · #118、#119、#120、#148、#543、#597、#598、#605、#732、#753、#993
- [Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)  · #2、#7、#129、#204、#241、#360、#533、#575、#602、#662、#977
- [Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)  · #109、#522、#534
- [Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)  · #15、#17、#183、#205、#529、#641、#701、#702、#716、#883、#946、#947
- [PyMuPDF · 文本定位与高亮](https://pymupdf.readthedocs.io/en/latest/recipes-text.html)  · #188、#211、#747、#748
- [Python · CSV 方言和 DictReader](https://docs.python.org/3/library/csv.html)  · #773
- [Elastic · 多动作别名切换](https://www.elastic.co/docs/manage-data/data-store/aliases)  · #115
- [Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)  · #19、#217、#321、#532、#661、#820
- [Elastic · 布尔查询与过滤条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query)  · #232、#573、#821、#884
- [LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)  · #20、#108、#111、#112、#113、#114、#530、#568、#745、#932
- [LangChain · 动态工具选择](https://docs.langchain.com/oss/python/langchain/agents)  · #3、#215、#510、#742
- [Redis · 向量索引、更新与过滤](https://redis.io/docs/latest/develop/ai/search-and-query/vectors/)  · #250
- [Microsoft GraphRAG · 全局和局部查询](https://microsoft.github.io/graphrag/query/overview/)  · #170、#272
- [KeyBERT · 关键词候选与嵌入](https://maartengr.github.io/KeyBERT/)  · #553
- [LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)  · #25、#26、#124、#126、#141、#216、#265、#267、#268、#269、#281、#340、#362、#464、#582、#637、#735、#757、#781、#819
- [LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)  · #139、#257、#270、#581、#638、#734、#771、#798、#869
- [LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)  · #6、#22、#123、#243、#280、#330、#717、#945
- [Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)  · #24、#121、#122、#140、#244、#251、#266、#311、#331、#583、#752
- [Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)  · #358、#460
- [LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)  · #27、#28、#127、#359、#672、#976
- [LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)  · #4、#5、#132、#203、#288、#361、#741
- [LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)  · #133、#264、#271、#453、#459、#509
- [LangGraph · 超步、状态与合并规则](https://docs.langchain.com/oss/python/langgraph/graph-api)  · #8、#262
- [LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)  · #10、#261、#454
- [PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)  · #526

## 开源实现

- [Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)  · Git blob `98b6e8c5f89d95d3e296f1b2a8b24d5cab5cc28b` · #118、#119、#120、#148、#534、#543、#732、#993
- [Faiss · HNSW 贪心下降与 efSearch](https://github.com/facebookresearch/faiss/blob/main/faiss/impl/HNSW.cpp)  · Git blob `98562764ec2ff93db6053c7e14b3b8c4a8b472d1` · #598、#605
- [Faiss · 向量范数、内积和距离内核](https://github.com/facebookresearch/faiss/blob/main/faiss/utils/distances.cpp)  · Git blob `6540edaa9efe819db07c0a21a8260aebd785c7e6` · #116、#117
- [Lucene · BM25Similarity 的 idf 和长度归一](https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/similarities/BM25Similarity.java)  · Git blob `c54a019f4e26e9a73028c3236073c45f1884642c` · #151、#212
- [LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)  · Git blob `797c6ddcb3012ab2faf11a84bb1d037fcf74ebd3` · #11、#12、#109、#210、#290、#291、#345
- [LangChain v0.3 · SelfQueryRetriever 查询翻译](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/self_query/base.py)  · Git blob `c3a268d02bd62667960bcd13be2229029b412ec3` · #232、#289、#574、#746、#821、#884
- [LangChain · ParentDocumentRetriever 父子 ID 映射](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/parent_document_retriever.py)  · Git blob `635f320f21f7ca5638fce3f769056aec1f15b61d` · #209、#641、#716
- [LangChain · MultiQueryRetriever 查询并集](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_query.py)  · Git blob `76105cbfd73f542ef61fb11ecc94ea5207a2473a` · #542、#857、#948、#979
- [Lucene · PhraseQuery 词位置](https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/PhraseQuery.java)  · Git blob `aa295c55686338b954c62bc8ace71a7ff84e7fff` · #150、#760
- [WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)  · Git blob `50022934046bd1576cb79985711236816dda5b50` · #114、#541、#573、#745
- [FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)  · Git blob `c7c6fec27f0a4dd0eaf93639bb9d19930dd0739f` · #13、#14、#549
- [FlagEmbedding · 难负例挖掘脚本](https://github.com/FlagOpen/FlagEmbedding/blob/master/scripts/hn_mine.py)  · Git blob `3092aba8f711564fa1543dfc443ca6287275032a` · #606
- [LlamaIndex · 分数过滤、相邻节点和长上下文排序](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/postprocessor/node.py)  · Git blob `3011cdfbca5198fb58c041723dd0f4d08834e020` · #231、#445、#610、#753
- [LangChain · 检索后压缩](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/contextual_compression.py)  · Git blob `8f82c6f5b6dd24a9e07258661f0db03a8e8889a2` · #110
- [LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)  · Git blob `8256bbc444949b87ec62b7b734eefeea344d98a7` · #2、#4、#7、#8、#204、#215、#360、#475、#522、#533、#548、#575、#977
- [LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)  · Git blob `bb7a2a3d0ea44bc6988fbf7c0db85aefe5a99546` · #169、#170、#272、#521、#576、#736、#737、#738、#980
- [Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)  · Git blob `605e3cc82e5c6107d6bf97231b22dc4aec0117e0` · #15、#111、#205、#701、#747
- [LangChain · Markdown 标题与段落合并](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/markdown.py)  · Git blob `e24c3ebbb9784a67aa2f65665e4dbc795ced8955` · #183、#947
- [LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)  · Git blob `19721ea5304a18f3d10938ae645b297b36b65860` · #17、#211、#230、#702、#946
- [LangChain · 按分隔符递归拆分](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/character.py)  · Git blob `8d97aef76fea034414a4bef458d494e8f432d01e` · #16、#943
- [Elasticsearch · applyAliasActions](https://github.com/elastic/elasticsearch/blob/main/server/src/main/java/org/elasticsearch/cluster/metadata/MetadataIndexAliasesService.java)  · Git blob `d22e8a2a5ec13f115ff066c6dce1d676726b6eb8` · #115
- [Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)  · Git blob `e3456a65cba236d5cfe36b89495da2945ccd8ac5` · #18、#149、#159、#531
- [Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)  · Git blob `32d474c815869f050a315966adc145dfa23adef2` · #19、#217、#321、#532、#661、#820
- [LangChain v0.3 · 来源 ID、强制更新与过期清理](https://github.com/langchain-ai/langchain/blob/v0.3/libs/core/langchain_core/indexing/api.py)  · Git blob `0dbea38172f367d8e28aefb5e2a782c10b93c5a2` · #20、#113、#568、#932
- [Docling · 按预算切表并带回表头](https://github.com/docling-project/docling-core/blob/main/docling_core/transforms/chunker/hybrid_chunker.py)  · Git blob `e36eb4a64e4540a9b576b244da8718b964588229` · #529、#883
- [PyMuPDF · search_for 和高亮标注](https://github.com/pymupdf/PyMuPDF/blob/main/src/__init__.py)  · Git blob `2bf780c103520841aaf436e7fa47ffa969b6ae36` · #188、#748
- [LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)  · Git blob `da75301da8e3699dc27e29e9468382b0a4a81695` · #108、#112、#147、#199、#528、#730、#749
- [Faiss · IndexFlat 精确搜索接口](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexFlat.h)  · Git blob `52547ef1e8ae016d1cc948dfc90de43e14bf88aa` · #250、#597
- [KeyBERT · extract_keywords](https://github.com/MaartenGr/KeyBERT/blob/master/keybert/_model.py)  · Git blob `752446f9041f7fe712c3abb92a78ef45c466364a` · #553
- [CPython · DictReader 多列和缺列处理](https://github.com/python/cpython/blob/main/Lib/csv.py)  · Git blob `08b1d505fcbd25c4284e873036bd9c98f7122fcb` · #773
- [FlagEmbedding · 查询编码和向量归一化](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/inference/embedder/encoder_only/base.py)  · Git blob `e3f8ae11b8ec8db17694a3d03c0ea1fa2fafcdb0` · #530、#700
- [Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)  · Git blob `07326f4546c20bb8dfa6a0762e0bcdd114f6b657` · #25、#26、#124、#126、#267、#268、#269、#281、#464、#581、#582、#637、#638、#735、#757、#819
- [Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)  · Git blob `5bd5512436cc6f3cbd5ce03d10808d3e6eef067b` · #27、#127、#139、#141、#257、#340、#362、#526、#672、#734、#781、#869
- [Mem0 · MilvusDB 适配器和条件检索](https://github.com/mem0ai/mem0/blob/main/mem0/vector_stores/milvus.py)  · Git blob `c415722f4f09bc371932307afcad03c924a924b9` · #270、#771、#798
- [LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)  · Git blob `8aeeecb128bcc2935eca39d1dc3d56b9bedd7abb` · #22、#24、#123、#243、#244、#251、#265、#266、#311、#330、#331、#717、#945
- [LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)  · Git blob `30f1f3c0df14838e013fe183d2a8521bb4d642f9` · #121、#140、#280、#752
- [LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)  · Git blob `5f829e59e3bf15fc528ba241dfa486eabbeffb0b` · #6、#28、#364
- [LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)  · Git blob `9e90b5bc07fc7103bbb697d815b0406466f723f5` · #5、#122、#132、#133、#203、#216、#264、#271、#288、#358、#359、#361、#453、#460、#509、#583、#976
- [LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)  · Git blob `171becadd03f0661a11689299956efe1af4eff3b` · #3、#10、#459、#662、#742
- [Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)  · Git blob `a1ab161eb32b61a6d49caff40bdce9e231e4681d` · #567、#733
- [DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)  · Git blob `5d6ac5e91bb9c0c33b664831aa6cf3fcf37b16db` · #241、#261、#454、#510、#602
- [Eino · 图的分支和编译](https://github.com/cloudwego/eino/blob/main/compose/graph.go)  · Git blob `e2e36ab0a3115e419770a886b0f063bb4b284eaa` · #129、#262、#741

## 论文与评测

- [HNSW · 多层邻近图](https://arxiv.org/abs/1603.09320) 摘要 · #598、#605
- [Faiss · 大规模相似搜索](https://arxiv.org/abs/1702.08734) 摘要 · #119
- [BEIR · 跨领域检索与计算代价](https://arxiv.org/abs/2104.08663) 摘要 · #13、#14、#147、#150、#151、#549、#760
- [BGE-M3 · 多语、多表示与多粒度](https://arxiv.org/abs/2402.03216) 摘要 · #530、#542、#749
- [Lost in the Middle · 证据位置实验](https://arxiv.org/abs/2307.03172) 摘要 · #121、#140、#230、#243、#291、#610、#641、#661、#716
- [混合检索实验 · 加权分数与 RRF](https://arxiv.org/abs/2210.11934) 摘要 · #11、#12、#212、#290、#345、#979
- [GraphRAG · 全局问题与社区摘要](https://arxiv.org/abs/2404.16130) 摘要 · #170、#272、#576、#980
- [IRCoT · 交替推理与检索](https://arxiv.org/abs/2212.10509) 摘要 · #521、#857
- [Self-RAG · 按需检索与自评](https://arxiv.org/abs/2310.11511) 摘要 · #204、#475、#533、#548、#575、#733
- [RAGAS · 检索与生成分开评估](https://arxiv.org/abs/2309.15217) 摘要 · #18、#159、#531
- [长上下文与 RAG 的成本和质量比较](https://arxiv.org/abs/2407.16833) 摘要 · #110、#445
- [DPR · 稠密段落召回](https://arxiv.org/abs/2004.04906) 摘要 · #209、#541
- [The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/) 正文选读 · #109、#210、#522、#534
- [Chain-of-Table · 表格操作与推理](https://arxiv.org/abs/2401.04398) 摘要 · #289、#746、#773、#883
- [Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1) 正文选读 · #108、#116、#117、#118、#120、#148、#250、#543、#597、#700、#732、#993
- [ANCE · 近邻难负样本](https://arxiv.org/abs/2007.00808) 摘要 · #606
- [CRAG · 评估和修正检索](https://arxiv.org/abs/2401.15884) 摘要 · #231、#321、#753
- [ALCE · 引用质量评估](https://arxiv.org/abs/2305.14627) 摘要 · #188、#532、#748
- [RAG 与无监督微调的知识更新对照](https://arxiv.org/abs/2312.05934) 摘要 · #528、#730
- [OmniDocBench · 多版式解析评测](https://arxiv.org/abs/2412.07626) 摘要 · #15、#111、#205、#211、#529、#701、#702、#747、#947
- [RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1) 正文选读 · #16、#17、#112、#149、#183、#199、#745、#943、#946
- [Rewrite-Retrieve-Read · 查询改写](https://arxiv.org/abs/2305.14283) 摘要 · #574、#884、#948
- [知识冲突实验 · 外部证据与参数记忆](https://arxiv.org/abs/2305.13300) 摘要 · #19、#217、#573、#820
- [FreshQA · 时效性与错误前提](https://arxiv.org/abs/2310.03214) 摘要 · #20、#113、#114、#115、#232、#568、#821、#932
- [LightRAG · 两级图检索](https://arxiv.org/abs/2410.05779) 摘要 · #169
- [KAG · 领域知识与逻辑推理](https://arxiv.org/abs/2409.13731) 摘要 · #736、#737、#738
- [EmbedRank · 单文档无监督关键短语抽取](https://arxiv.org/abs/1801.04470) 摘要 · #553
- [Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1) 正文选读 · #124、#270、#464、#581、#582、#637、#771、#798
- [LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1) 正文选读 · #25、#28、#122、#126、#139、#267、#268、#269、#281、#340、#362、#526、#638、#734、#735、#781、#869
- [LoCoMo · 多会话对话评测](https://arxiv.org/abs/2402.17753) 摘要 · #27、#123、#141、#266、#280、#364、#717
- [MemGPT · 分层记忆管理](https://arxiv.org/abs/2310.08560) 摘要 · #22、#24、#216、#244、#251、#257、#265、#311、#330、#331、#583、#672、#752
- [Generative Agents · 记忆、反思与规划](https://arxiv.org/abs/2304.03442) 摘要 · #26、#757、#819
- [ReAct · 推理与行动交替](https://arxiv.org/abs/2210.03629) 摘要 · #2、#3、#6、#10、#129、#215、#262、#662、#742
- [Tree of Thoughts · 分支搜索和回溯](https://arxiv.org/abs/2305.10601) 摘要 · #288
- [Plan-and-Solve · 先规划后求解](https://arxiv.org/abs/2305.04091) 摘要 · #4、#361
- [τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1) 正文选读 · #7、#127、#133、#261、#360、#454、#459、#602、#977
- [Reflexion · 利用反馈改进后续尝试](https://arxiv.org/abs/2303.11366) 摘要 · #5、#8、#203、#359、#976
- [RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/abs/2406.18665) 摘要 · #453、#945
- [AgentBench · 交互环境中的智能体评估](https://arxiv.org/abs/2308.03688) 摘要 · #241
- [Adaptive-RAG · 随问题复杂度选择检索策略](https://arxiv.org/html/2403.14403v1) 正文选读 · #264、#271、#509、#510、#567
- [LLMCompiler · 并行函数调用](https://arxiv.org/abs/2312.04511) 摘要 · #132、#358、#460、#741

## 国内开发实践

- [网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)  · #11、#13、#17、#18、#114、#149、#199、#209、#230、#291、#445、#531、#574、#597、#610、#641、#753、#946、#948
- [Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)  · #108、#250、#732
- [腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)  · #20、#110、#112、#113、#115、#159、#183、#204、#475、#528、#530、#533、#541、#548、#553、#568、#575、#576、#716、#730、#745、#773、#932、#947
- [OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)  · #19、#169、#272、#289、#521、#543、#736、#737、#738、#746、#820、#857、#979、#980
- [MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)  · #205、#211、#529、#701、#747、#748、#883
- [RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)  · #15、#16、#111、#188、#217、#321、#532、#702、#943
- [智源 BGE-M3 · 混合检索与重排示例](https://github.com/FlagOpen/FlagEmbedding/blob/master/research/BGE_M3/README.md)  · #147、#542、#549、#700、#749
- [智源 FlagEmbedding · 训练样本与负例挖掘](https://github.com/FlagOpen/FlagEmbedding/blob/master/examples/finetune/embedder/README.md)  · #606
- [Milvus 工程示例 · 多向量检索与 RRFRanker](https://milvus.io/docs/zh/multi-vector-search.md)  · #12、#210、#345
- [Milvus 工程示例 · 标量过滤与迭代过滤](https://milvus.io/docs/zh/filtered-search.md)  · #232、#573、#821、#884
- [Milvus 工程示例 · 全文分析与 BM25](https://milvus.io/docs/zh/full-text-search.md)  · #150、#151、#212、#760
- [Milvus 2.2 历史压测 · 副本、并发与延迟](https://milvus.io/docs/zh/benchmark.md)  · #109、#522、#534
- [Milvus 中文示例 · 归一化与内积](https://milvus.io/docs/zh/metric.md)  · #116、#117
- [Milvus IVF_FLAT 实例 · nlist 与 nprobe](https://milvus.io/docs/zh/ivf-flat.md)  · #119、#120
- [字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)  · #25、#27、#28、#124、#126、#139、#267、#268、#269、#281、#340、#526、#582、#637、#638、#734、#757、#771、#781、#819、#869
- [字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)  · #26、#121、#122、#127、#216、#243、#244、#251、#265、#266、#280、#311、#330、#331、#362、#460、#583、#661、#672、#717、#945、#976
- [字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)  · #288、#509
- [扣子 Coze Studio · 工作流和资源编排](https://github.com/coze-dev/coze-studio/blob/main/README.zh_CN.md)  · #271、#459
- [字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)  · #510
- [Milvus 工程实测 · HNSW 召回、延迟与内存](https://milvus.io/zh/blog/choosing-the-right-hnsw-index-in-milvus.md)  · #118、#148、#598、#605、#993
- [Milvus 技术实践 · 向量图 RAG 两阶段重排](https://milvus.io/zh/blog/improving-vector-graph-rag-with-two-stage-jev-reranking.md)  · #14、#170、#231、#290
- [Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)  · #22、#24、#123、#140、#141、#257、#270、#364、#464、#581、#735、#752、#798
- [字节 Eino 实践 · 组件选型与图编排](https://www.cloudwego.io/zh/docs/eino/overview/bytedance_eino_practice/)  · #241、#261、#361、#741
- [字节 Eino ADK · 多智能体与循环示例](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk0_1/)  · #5、#7、#8、#132、#203、#262、#358、#360、#977
- [字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)  · #3、#6、#10、#133、#215、#359、#662、#742
- [字节 Eino · 固定流程与动态决策组合](https://www.cloudwego.io/zh/docs/eino/overview/graph_or_agent/)  · #2、#4、#129、#264、#453、#454、#567、#602、#733
