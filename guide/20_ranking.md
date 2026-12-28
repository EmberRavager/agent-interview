# 召回与重排 · 47 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 14 题](#easy) → [中等 · 22 题](#medium) → [困难 · 11 题](#hard)

<a name="easy"></a>

## 简单 · 14 题

### 011　为什么同时保留 BM25 和向量检索？

**简单 · AI 参考回答**　**BM25 擅长匹配原词，向量检索擅长识别不同说法里的相同含义，两路能补回对方漏掉的证据。**

比如用户问“E104，钱扣了但订单没出来”。错误码适合按词查，后半句可能对应文档里的“支付成功但建单失败”。两路都在授权范围内检索，再按片段 ID 去重、融合排名。

我会看两路各自多找回了哪些正确片段，再看融合后的前几条是否更准。只有延迟增加、答案没改善，就不用保留双路。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 013　粗排后为什么还要用 Cross-Encoder？

**简单 · AI 参考回答**　**粗排先缩小候选范围，Cross-Encoder 再把问题和候选片段放在一起，判断细节条件是否匹配。**

比如问“已拆封的耳机能退吗”，两段退货政策都可能被召回，但一段只适用于未拆封商品。交叉编码器能让问题和段落中的词直接交互，给每个问答对重新打分。

逐对计算代价高，所以只重排少量候选。正确条款压根没被召回时，应该先查召回链路。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 116　余弦相似度怎么算？

**简单 · AI 参考回答**　**余弦相似度就是两个非零向量单位化后的点积。**

对两个非零向量，把对应维度相乘求和，再除以两个向量的 L2 范数之积。它度量方向，忽略长度。两边已经单位化时直接算内积即可。零向量没有定义良好的夹角，入库前要单独处理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Milvus · 向量距离和相似度](https://milvus.io/docs/metric.md)
- 开源实现　[Faiss · 向量范数、内积和距离内核](https://github.com/facebookresearch/faiss/blob/main/faiss/utils/distances.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Milvus 中文示例 · 归一化与内积](https://milvus.io/docs/zh/metric.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 117　除余弦相似度外，还能怎样比较向量？

**简单 · AI 参考回答**　**看重向量大小对打分的贡献可用内积，关心空间距离可用欧氏距离。**

常用内积和欧氏距离。内积受向量长度影响，欧氏距离越小越近。两边都是单位向量时，平方欧氏距离等于 2 减去两倍内积，所以三种方法排序等价。实际应与模型训练时的相似度定义保持一致。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Milvus · 向量距离和相似度](https://milvus.io/docs/metric.md)
- 开源实现　[Faiss · 向量范数、内积和距离内核](https://github.com/facebookresearch/faiss/blob/main/faiss/utils/distances.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Milvus 中文示例 · 归一化与内积](https://milvus.io/docs/zh/metric.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 119　ANN 为什么比精确近邻搜索快？

**简单 · AI 参考回答**　**ANN 通过少比较一部分候选来降低延迟，代价是可能漏掉真正的最近邻。**

以 IVF 为例，先把向量归到不同簇，查询时只扫描最接近的若干簇，省去其余距离计算。靠近簇边界的真近邻可能被漏掉。增加 nprobe 通常能提高召回，也扩大了扫描量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss · 大规模相似搜索](https://arxiv.org/html/1702.08734v1)（正文选读）论文讨论倒排列表与粗量化，扫描量还受分组是否均衡影响。
- 国内开发实践　[Milvus IVF_FLAT 实例 · nlist 与 nprobe](https://milvus.io/docs/zh/ivf-flat.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 120　聚类在大规模向量检索中起什么作用？

**简单 · AI 参考回答**　**聚类把全库搜索缩小成几个局部搜索，选错簇就可能漏召回。**

IVF 用聚类中心做第一层路由，每个中心关联一组向量。nlist 决定分多少组，nprobe 决定查几组。簇大小不均时热门簇可能拖慢请求，所以还要看实际扫描量的分布。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Milvus IVF_FLAT 实例 · nlist 与 nprobe](https://milvus.io/docs/zh/ivf-flat.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 150　倒排索引同时命中两个词，能证明原话连续吗？

**简单 · AI 参考回答**　**不能，同一文档命中两个词并没有约束它们的顺序和间距。**

两个词的倒排记录指向同一文档只能证明共现。短语查询还要核对词序和位置，slop 为零时按分析后的相对位置匹配。分词或同义词会改变结果，逐字引用还应回到原文核对。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · match_phrase 与 slop](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-match-query-phrase)
- 开源实现　[Lucene · PhraseQuery 词位置](https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/PhraseQuery.java)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[Milvus 工程示例 · 全文分析与 BM25](https://milvus.io/docs/zh/full-text-search.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 212　BM25 的主要排序信号是什么？

**简单 · AI 参考回答**　**BM25 综合词的稀有程度、词频的饱和效应和文档长度来打分。**

先对查询分词，对各命中词累加贡献。逆文档频率让少见词更有区分度，文档内词频经过饱和处理，再按文档相对长度校正。中文业务先检查分词和专有名词保留情况，再考虑调整参数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Lucene 9.12 · BM25 的 k1 与 b](https://lucene.apache.org/core/9_12_0/core/org/apache/lucene/search/similarities/BM25Similarity.html)
- 开源实现　[Lucene · BM25Similarity 的 idf 和长度归一](https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/similarities/BM25Similarity.java)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[Milvus 工程示例 · 全文分析与 BM25](https://milvus.io/docs/zh/full-text-search.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-agent-development-intern-first-round-2927060/)

### 289　精确业务查询为什么有时不经过 RAG？

**简单 · AI 参考回答**　**有唯一标识且要求实时准确的业务事实，直接查权威接口往往更可靠。**

订单状态、实时库存和精确金额有明确数据源。先解析实体和条件，鉴权后走参数化查询或业务 API，由系统计算数值。需要解释规则时再检索说明文档，分别标出业务数据时间和规则版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain v0.3 · SelfQueryRetriever 查询翻译](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/self_query/base.py)
- 论文与评测　[Chain-of-Table · 表格操作与推理](https://arxiv.org/html/2401.04398v1)（正文选读）论文将表格操作显式纳入推理过程，没有验证所有业务表格场景。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 541　文件索引与向量检索有什么区别？

**简单 · AI 参考回答**　文件名、路径和关键词索引适合已知名称或原文定位，向量索引更擅长用不同说法找相近内容。可先按目录和权限缩小范围，再检索段落。文件重命名或删除时要同步更新映射。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[DPR · 稠密段落召回](https://arxiv.org/html/2004.04906v1)（正文选读）论文分别编码问题和段落，通过向量点积衡量相关性。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

### 542　同一实体有方言名和别称，向量检索一定识别得出吗？

**简单 · AI 参考回答**　向量接近不能证明同一实体。先为规范名称、别称和方言建立可审计的别名表，将查询扩展后混合召回。遇到一名多物时再结合地区和属性核对，用未见过的别称单独测试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[BGE-M3 · 三种检索表示](https://bge-model.com/bge/bge_m3.html)
- 开源实现　[LangChain · MultiQueryRetriever 查询并集](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_query.py)
- 论文与评测　[BGE-M3 · 多语、多表示与多粒度](https://arxiv.org/html/2402.03216v1)（正文选读）同一模型提供多种表示，比较时应固定语料并单测各路的增量。
- 国内开发实践　[智源 BGE-M3 · 混合检索与重排示例](https://github.com/FlagOpen/FlagEmbedding/blob/master/research/BGE_M3/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

### 597　FAISS 和 Elasticsearch 在向量检索中的角色有何区别？

**简单 · AI 参考回答**　Faiss 提供进程内向量索引和搜索原语，存储映射、权限及服务治理通常由应用承担。Elasticsearch 可将近邻搜索、关键词检索和结构化过滤放在同一服务。按已有系统、更新需求和运维成本取舍。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexFlat 精确搜索接口](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexFlat.h)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

### 610　不断提高召回数量能否持续提高回答质量？

**简单 · AI 参考回答**　增大 K 能提高找到证据的机会，也会带入重复或冲突内容，拉长输入。固定生成模型和提示，分别画候选召回、最终正确率与成本曲线。若召回上升而答案变差，检查证据位置并尝试重排压缩。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LlamaIndex · 分数过滤、相邻节点和长上下文排序](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/postprocessor/node.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-first-round-948634862812946432/)

### 760　什么检索场景可以先不用向量召回？

**简单 · AI 参考回答**　当查询以订单号、精确错误串或固定产品编码为主，先用精确字段或短语搜索建立基线。检查分词是否拆坏标识符。若漏召主要来自同义表达，再引入向量召回并比较新增的有效命中。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · match_phrase 与 slop](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-match-query-phrase)
- 开源实现　[Lucene · PhraseQuery 词位置](https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/PhraseQuery.java)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[Milvus 工程示例 · 全文分析与 BM25](https://milvus.io/docs/zh/full-text-search.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

<a name="medium"></a>

## 中等 · 22 题

### 012　两路召回用 RRF 融合，为什么不直接把分数相加？

**中等 · AI 参考回答**　BM25 和余弦分数的尺度不同，直接相加会让数值较大的一路占优。RRF 将各路从 1 开始的名次 r 转成 1/(k+r) 再累加。它会丢掉分差，有标注数据时应与校准后的加权融合对照。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · RRF 公式与 rank_constant](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[Milvus 工程示例 · 多向量检索与 RRFRanker](https://milvus.io/docs/zh/multi-vector-search.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 118　向量规模涨到几十万后如何提速？

**中等 · AI 参考回答**　先测全量精确检索的时延和吞吐，确认时间花在算距离还是读数据。若扫描是瓶颈，用 IVF 或 HNSW 缩小候选。以同一批查询的精确结果为基准，在目标并发下比较召回、尾延迟与内存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Milvus 工程实测 · HNSW 召回、延迟与内存](https://milvus.io/zh/blog/choosing-the-right-hnsw-index-in-milvus.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 147　Embedding 模型怎样选型？

**中等 · AI 参考回答**　先按语言、长度和部署预算筛选模型。固定切块与检索方式，用自己的简称、跨语种、长文和难负例比较 Recall@K、排序、编码耗时和存储成本。公开榜单用于初筛，上线前还要看最终答案是否改善。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[BGE-M3 · 三种检索表示](https://bge-model.com/bge/bge_m3.html)
- 开源实现　[LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[智源 BGE-M3 · 混合检索与重排示例](https://github.com/FlagOpen/FlagEmbedding/blob/master/research/BGE_M3/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 148　选择向量数据库时主要看什么？

**中等 · AI 参考回答**　从工作负载选型，列出向量数、维度、更新频率、过滤条件和可接受延迟。在相同召回水平下压测读写混合流量，记录内存和建库耗时，再验证删除可见性、故障恢复和日常运维成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Milvus 工程实测 · HNSW 召回、延迟与内存](https://milvus.io/zh/blog/choosing-the-right-hnsw-index-in-milvus.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 151　BM25 为什么不会一直奖励长片段的重复词？

**中等 · AI 参考回答**　BM25 的词频贡献逐渐饱和，重复出现的边际收益越来越小。k1 控制饱和速度，b 控制相对平均文档长度的校正力度。长段落堆词未必排前，稀有术语与短段精确命中也会影响排序。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Lucene 9.12 · BM25 的 k1 与 b](https://lucene.apache.org/core/9_12_0/core/org/apache/lucene/search/similarities/BM25Similarity.html)
- 开源实现　[Lucene · BM25Similarity 的 idf 和长度归一](https://github.com/apache/lucene/blob/main/lucene/core/src/java/org/apache/lucene/search/similarities/BM25Similarity.java)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[Milvus 工程示例 · 全文分析与 BM25](https://milvus.io/docs/zh/full-text-search.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 209　双层向量检索如何实现？

**中等 · AI 参考回答**　若双层指文档和段落，先检索文档摘要或标题，再限定文档 ID 搜正文片段。第一层漏掉就无法在第二层找回，可保留一小路全库段落检索兜底，分别统计文档命中率和证据命中率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LangChain · ParentDocumentRetriever 父子 ID 映射](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/parent_document_retriever.py)
- 论文与评测　[DPR · 稠密段落召回](https://arxiv.org/html/2004.04906v1)（正文选读）论文分别编码问题和段落，通过向量点积衡量相关性。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

### 210　混合检索应该并行还是串行？

**中等 · AI 参考回答**　词法和向量互不依赖时可并行，设置共同截止时间再融合，关键路径取决于慢的一路。若先要限定商品或租户范围，先确定范围再检索。并行可能增加峰值负载，要在目标并发下测尾延迟。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[Milvus 工程示例 · 多向量检索与 RRFRanker](https://milvus.io/docs/zh/multi-vector-search.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

### 231　Top-K 结果里混入大量噪声怎么改？

**中等 · AI 参考回答**　先标出正确证据在候选里的位置。若已召回却排得靠后，尝试重排、去重与分数过滤。若压根没召回，先修查询或索引。在无答案样本上检查误答，别只靠缩小 K 把必要证据也删掉。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LlamaIndex · 分数过滤、相邻节点和长上下文排序](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/postprocessor/node.py)
- 论文与评测　[CRAG · 评估和修正检索](https://arxiv.org/html/2401.15884v1)（正文选读）研究先判断检索质量，再按证据是否可靠调整后续处理。
- 国内开发实践　[Milvus 技术实践 · 向量图 RAG 两阶段重排](https://milvus.io/zh/blog/improving-vector-graph-rag-with-two-stage-jev-reranking.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

### 290　三路召回怎样把候选缩到最终证据？

**中等 · AI 参考回答**　各路先按预算取候选，用稳定片段 ID 对齐，同一路重复结果只计一次。按名次或校准分数融合，截取少量候选做交叉重排。最后合并相邻证据并按上下文预算选取，逐层检查关键证据是否被截掉。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · RRF 公式与 rank_constant](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[Milvus 技术实践 · 向量图 RAG 两阶段重排](https://milvus.io/zh/blog/improving-vector-graph-rag-with-two-stage-jev-reranking.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 291　怎样处理召回结果集中在同一批近重复文档的问题？

**中等 · AI 参考回答**　先按来源 ID 和正文指纹去重，再把相邻或高度相似的片段聚类，每组优先留最相关的一条。多来源问题可限制单文档占比。相似条款若日期、金额或否定词不同，必须保留差异。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 573　不同产品的说明书段落相似，怎样避免串产品？

**中等 · AI 参考回答**　入库绑定产品 ID、型号和适用版本，查询先解析这些条件并限制候选范围，再做语义匹配。型号不明确时追问。用同一句操作说明、不同型号参数的样本检查是否串用证据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 布尔查询与过滤条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[知识冲突实验 · 外部证据与参数记忆](https://arxiv.org/html/2305.13300v1)（正文选读）实验中，外部材料与模型已有知识冲突时，模型并不总能遵循给定材料。
- 国内开发实践　[Milvus 工程示例 · 标量过滤与迭代过滤](https://milvus.io/docs/zh/filtered-search.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

### 574　Query Rewrite 如何防止旧话题污染当前搜索？

**中等 · AI 参考回答**　只取与当前实体和意图有关的历史，要求改写保留本轮明确的名称、否定词与版本号。检测到换话题时直接用原句。保留原始查询做对照，分别跟踪指代消解收益与跨话题误召。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain v0.3 · SelfQueryRetriever 查询翻译](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/self_query/base.py)
- 论文与评测　[Rewrite-Retrieve-Read · 查询改写](https://arxiv.org/html/2305.14283v1)（正文选读）研究把改写作为可单独优化的组件，需要结合下游问答验证。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

### 576　普通 RAG、GraphRAG 和 LLM Wiki 如何选择？

**中等 · AI 参考回答**　局部事实优先从原文检索。跨实体关系或全库主题归纳可测试图索引与社区摘要。高频复用的专题可预先维护互链 Wiki，但要承担增量更新和来源追溯成本。用相同问题比较质量与维护工作量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[GraphRAG · 全局问题与社区摘要](https://arxiv.org/html/2404.16130v1)（正文选读）研究比较了不同层级的社区摘要，主要面向全库归纳问题。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

### 598　HNSW 如何找到近似邻居？

**中等 · AI 参考回答**　HNSW 在稀疏上层从入口点贪心靠近目标，再逐层下降，到底层维护候选集合扩展邻居。查询时增大 efSearch 能探索更多路径，通常用更多延迟换召回。构图参数还会影响内存和建库时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · HNSW 贪心下降与 efSearch](https://github.com/facebookresearch/faiss/blob/main/faiss/impl/HNSW.cpp)
- 论文与评测　[HNSW · 多层邻近图](https://arxiv.org/abs/1603.09320)（摘要）分层邻近图提供搜索思路，具体搜索宽度取决于实现和数据。
- 国内开发实践　[Milvus 工程实测 · HNSW 召回、延迟与内存](https://milvus.io/zh/blog/choosing-the-right-hnsw-index-in-milvus.md)

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

### 641　父子 Chunk 检索如何兼顾定位与语境？

**中等 · AI 参考回答**　用小块向量定位细节，保存父文档 ID 与段落位置。命中后按 ID 取回上层段落，再合并重复父块。父块过长时只补标题和相邻句，比较证据完整性与输入长度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · ParentDocumentRetriever 父子 ID 映射](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/parent_document_retriever.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 746　表格按行向量化与只检索表元数据分别适合什么问题？

**中等 · AI 参考回答**　元数据适合回答有哪些表、某指标在哪一列。行向量适合按描述寻找记录。遇到求和、排名或精确条件，先定位表和字段，再交给查询引擎计算。只取相似行无法保证统计覆盖完整。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain v0.3 · SelfQueryRetriever 查询翻译](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/self_query/base.py)
- 论文与评测　[Chain-of-Table · 表格操作与推理](https://arxiv.org/html/2401.04398v1)（正文选读）论文将表格操作显式纳入推理过程，没有验证所有业务表格场景。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-llm-app-intern-second-956864038468648960/)

### 749　BGE-M3 的选型理由怎么验证？

**中等 · AI 参考回答**　选真实中文、跨语言、短查询和长文档样本，固定切块，对比稠密、稀疏、多向量及其组合。除了召回和排序，记录每种表示的索引体积与推理开销，确认多一种表示带来的收益是否值得。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[BGE-M3 · 三种检索表示](https://bge-model.com/bge/bge_m3.html)
- 开源实现　[LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)
- 论文与评测　[BGE-M3 · 多语、多表示与多粒度](https://arxiv.org/html/2402.03216v1)（正文选读）同一模型提供多种表示，比较时应固定语料并单测各路的增量。
- 国内开发实践　[智源 BGE-M3 · 混合检索与重排示例](https://github.com/FlagOpen/FlagEmbedding/blob/master/research/BGE_M3/README.md)

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

### 857　长查询除了压缩还可以怎样处理？

**中等 · AI 参考回答**　把长查询拆成共享约束和可独立检索的子问题，保留原始版本并合并去重。若后一个问题依赖前一个答案，先验证中间实体再发下一次搜索。对照原查询检查日期和否定条件是否丢失。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain · MultiQueryRetriever 查询并集](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_query.py)
- 论文与评测　[IRCoT · 交替推理与检索](https://arxiv.org/html/2212.10509v1)（正文选读）实验交替执行检索与推理，用中间信息影响下一轮检索。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-first-round-2929899/)

### 884　Self-query 检索器怎样处理带条件的自然语言？

**中等 · AI 参考回答**　模型把问题解析成语义文本、过滤表达式和可选条数，翻译器生成后端查询参数。字段、类型和运算符要按白名单校验。租户权限在服务端独立强制合并，禁止模型覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 布尔查询与过滤条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query)
- 开源实现　[LangChain v0.3 · SelfQueryRetriever 查询翻译](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/self_query/base.py)
- 论文与评测　[Rewrite-Retrieve-Read · 查询改写](https://arxiv.org/html/2305.14283v1)（正文选读）研究把改写作为可单独优化的组件，需要结合下游问答验证。
- 国内开发实践　[Milvus 工程示例 · 标量过滤与迭代过滤](https://milvus.io/docs/zh/filtered-search.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

### 948　查询改写与子问题拆分要调用两次模型吗？

**中等 · AI 参考回答**　若改写和拆分只依赖用户原话，一次结构化调用即可输出主查询及子问题。若第二问需要第一轮查到的实体或日期，就分轮执行。比较不拆、一次拆分和多轮检索的首答延迟及证据覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain · MultiQueryRetriever 查询并集](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_query.py)
- 论文与评测　[Rewrite-Retrieve-Read · 查询改写](https://arxiv.org/html/2305.14283v1)（正文选读）研究把改写作为可单独优化的组件，需要结合下游问答验证。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)

### 979　搜索数据权限，代码却只写 RBAC，怎么找到相关实现？

**中等 · AI 参考回答**　建立业务术语到代码符号的映射，用数据权限扩展角色、资源范围和 RBAC 等候选词，结合符号与语义检索。沿调用链确认是否真正约束数据行，不能把所有角色校验都算作数据权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain · MultiQueryRetriever 查询并集](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_query.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)

### 980　维 C 和水果有关系却未必语义相似，如何召回？

**中等 · AI 参考回答**　先把模糊关系说清，比如查含维生素 C 的水果。可用属性表筛选，也可从营养成分沿含有关系查食物，再按水果类别过滤。需要比较含量时统一单位并回到数据来源核实。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[GraphRAG · 全局问题与社区摘要](https://arxiv.org/html/2404.16130v1)（正文选读）研究比较了不同层级的社区摘要，主要面向全库归纳问题。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)

<a name="hard"></a>

## 困难 · 11 题

### 014　预训练重排模型的目标与业务不一致，如何验证效果？

**困难 · AI 参考回答**　固定同一批候选，让业务人员标注相关程度，特意放入同产品不同版本的难例。对比原排序与重排的 nDCG@10、首条正确率及延迟，分开看长尾类别。若关键业务退步，可保留原排序或做领域训练。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[Milvus 技术实践 · 向量图 RAG 两阶段重排](https://milvus.io/zh/blog/improving-vector-graph-rag-with-two-stage-jev-reranking.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 345　RRF 里的平滑常数 k 怎么选？

**困难 · AI 参考回答**　k 越小，榜首与后排的差距越明显。k 很大时，多路同时命中更占优势。固定候选窗口和各路权重，在验证集扫描多个 k，按业务分组比较排序指标，再用独立测试集确认。没有通用最优值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · RRF 公式与 rank_constant](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[混合检索实验 · 加权分数与 RRF](https://arxiv.org/html/2210.11934v1)（正文选读）对照实验发现 RRF 对参数敏感，归一化分数的凸组合在该实验中更优。
- 国内开发实践　[Milvus 工程示例 · 多向量检索与 RRFRanker](https://milvus.io/docs/zh/multi-vector-search.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 521　多跳检索越深越不准，怎么限制误差传播？

**困难 · AI 参考回答**　每次只用有来源的中间结果构造下一跳，记录实体、关系和原文。遇到同名实体保留多个候选，下一跳验证失败时回退。给跳数和检索次数设上限，最终逐条验证推理链是否都有证据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[IRCoT · 交替推理与检索](https://arxiv.org/html/2212.10509v1)（正文选读）实验交替执行检索与推理，用中间信息影响下一轮检索。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 522　怎样控制 Agentic RAG 的 P99 延迟？

**困难 · AI 参考回答**　把一次请求按规划、改写、检索、重排和生成拆成轨迹，定位慢请求的关键路径。用总截止时间分配各步预算，限制扇出、循环和重试。超时时跳过可选步骤，证据不足则说明缺口，同时检查完成率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[Milvus 2.2 历史压测 · 副本、并发与延迟](https://milvus.io/docs/zh/benchmark.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 543　十亿级鱼名怎样识别同类实体？

**困难 · AI 参考回答**　先区分十亿条记录和十亿个不同实体。能用标准学名或权威编号匹配的先归并，剩余按地域、分类和别名分组，用近邻检索生成候选。对同名异种做属性核验，低置信结果留待复核，避免全量两两比较。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

### 575　检索型 Agent 什么时候应该停止继续搜索？

**困难 · AI 参考回答**　把请求拆成需要证据的要点。全部覆盖且来源适用时结束。连续搜索只返回重复材料时，换一次检索策略或请求澄清。达到时间、费用或步数上限时返回已证实部分，指出缺口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Self-RAG · 按需检索与自评](https://arxiv.org/html/2310.11511v1)（正文选读）研究使用训练得到的反思标记，普通提示循环不能直接套用其效果。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

### 605　HNSW 调快以后如何确认漏了什么？

**困难 · AI 参考回答**　冻结语料、距离定义和过滤条件，先做精确 Top-K。逐档调整搜索宽度，对每条查询计算与精确结果的重合率，同时看 P95 和 P99。再核查漏掉的是否为业务关键证据，区分近似误差和模型误差。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · HNSW 贪心下降与 efSearch](https://github.com/facebookresearch/faiss/blob/main/faiss/impl/HNSW.cpp)
- 论文与评测　[HNSW · 多层邻近图](https://arxiv.org/abs/1603.09320)（摘要）分层邻近图提供搜索思路，具体搜索宽度取决于实现和数据。
- 国内开发实践　[Milvus 工程实测 · HNSW 召回、延迟与内存](https://milvus.io/zh/blog/choosing-the-right-hnsw-index-in-milvus.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

### 606　售后术语难区分，怎样构造 Embedding 微调样本？

**困难 · AI 参考回答**　把真实问法与正确条款配成正例，从当前模型的高排名结果中挖措辞相似但业务条件不同的负例，例如退款进度与退款流程。人工排除同样正确的片段，按意图和文档分组留出测试集。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[BGE-M3 · 三种检索表示](https://bge-model.com/bge/bge_m3.html)
- 开源实现　[FlagEmbedding · 难负例挖掘脚本](https://github.com/FlagOpen/FlagEmbedding/blob/master/scripts/hn_mine.py)
- 论文与评测　[ANCE · 近邻难负样本](https://arxiv.org/html/2007.00808v1)（正文选读）ANCE 从近邻索引中挖掘负样本，并排除已知正例。
- 国内开发实践　[智源 FlagEmbedding · 训练样本与负例挖掘](https://github.com/FlagOpen/FlagEmbedding/blob/master/examples/finetune/embedder/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

### 732　用 FAISS 时如何判断是否需要换成支持实时更新的向量服务？

**困难 · AI 参考回答**　先实测新增到可检索、删除到不可见的时间，以及并发更新时的延迟和恢复耗时。Faiss 不同索引的更新能力有差异。当副本同步、访问控制和一致性已占主要维护成本，再比较托管服务或专用数据库。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)

[实在智能 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shizai-agent-first-round-2945407/)

### 753　相似度阈值和 Top-K 如何联合调参？

**困难 · AI 参考回答**　先用较宽的候选窗口观察相关和无关片段的分数分布，在有答案与无答案集合上联合扫描 K 和阈值。统计漏召、错误作答和输入长度。更换模型或度量后重新校准，距离和相似度的比较方向可能相反。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[LlamaIndex · 分数过滤、相邻节点和长上下文排序](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/postprocessor/node.py)
- 论文与评测　[CRAG · 评估和修正检索](https://arxiv.org/html/2401.15884v1)（正文选读）研究先判断检索质量，再按证据是否可靠调整后续处理。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[超聚变 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xfusion-ai-llm-948249299312242688/)

### 993　千万级文档检索只调向量库参数为何可能无效？

**困难 · AI 参考回答**　对同一批问题比较精确搜索与近似搜索。精确能找到、近似找不到才优先调索引。若两者都漏，检查语料覆盖、切块、过滤和嵌入表示。候选正确但没进答案时，继续排查重排和生成。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 近似搜索和精确检索](https://www.elastic.co/docs/solutions/search/vector/knn)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Milvus 工程实测 · HNSW 召回、延迟与内存](https://milvus.io/zh/blog/choosing-the-right-hnsw-index-in-milvus.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
