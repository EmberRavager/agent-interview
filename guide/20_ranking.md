# 召回与重排 · 47 题

[专题目录](README.md) · [面经来源](sources.md)

## 011　为什么同时保留 BM25 和向量检索？

**AI 参考回答**　BM25 适合型号、术语等精确匹配，向量检索擅长同义表达。用两路候选的互补命中量检验是否值得同时保留。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 012　两路召回用 RRF 融合，为什么不直接把分数相加？

**AI 参考回答**　可以用 RRF，把同一文档在各列表的名次换成 1/(常数+名次) 后累加。它不依赖原始分数，但会丢失分差信息。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 013　粗排后为什么还要用 Cross-Encoder？

**AI 参考回答**　向量检索适合从大库快速找候选。交叉编码器让问题和段落的词元直接交互，更容易识别限定条件，但逐对计算更贵。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 014　预训练重排模型的目标与业务不一致，如何验证效果？

**AI 参考回答**　用业务查询标注相关段落，比较重排前后的 nDCG 和最终回答正确率。单看通用榜单无法说明领域效果。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 116　余弦相似度怎么算？

**AI 参考回答**　将向量点积除以两个非零向量的模长乘积。归一化后点积就是余弦相似度。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 117　除余弦相似度外，还能怎样比较向量？

**AI 参考回答**　点积保留模长影响，欧氏距离衡量空间距离。选择应与模型训练目标和归一化方式一致。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 118　向量规模涨到几十万后如何提速？

**AI 参考回答**　先压测精确检索，再比较 HNSW、IVF 等近似索引，用召回损失换取延迟和吞吐改善。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 119　ANN 为什么比精确近邻搜索快？

**AI 参考回答**　利用图、分区等结构跳过大量候选，不保证找到全部真近邻。用精确结果测 Recall@K。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 120　聚类在大规模向量检索中起什么作用？

**AI 参考回答**　先按质心分桶，查询只扫描相近的桶。扩大探测桶数能降低边界漏召回，但增加计算量。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 147　Embedding 模型怎样选型？

**AI 参考回答**　用真实查询和标注证据比较召回、延迟、向量存储与语言覆盖，避免只参考通用排名。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 148　选择向量数据库时主要看什么？

**AI 参考回答**　比较过滤能力、索引内存、写入可见性、备份恢复和运维成本，按真实读写比例压测。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 150　倒排索引同时命中两个词，能证明原话连续吗？

**AI 参考回答**　只能说明共现。要查词项位置和间距，再回看带时间戳的原文。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 151　BM25 为什么不会一直奖励长片段的重复词？

**AI 参考回答**　词频增益逐渐饱和，长度归一化也会削弱长文档的天然优势。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 209　双层向量检索如何实现？

**AI 参考回答**　先在文档或章节级筛选候选，再在候选范围做片段检索。分别检查两层造成的漏召回。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 210　混合检索应该并行还是串行？

**AI 参考回答**　候选来源独立时并行后融合，后一路依赖前一路过滤或预算紧时串行。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 212　BM25 的主要排序信号是什么？

**AI 参考回答**　稀有词匹配权重更高，词频贡献逐渐饱和，并按文档长度调整得分。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-agent-development-intern-first-round-2927060/)

## 231　Top-K 结果里混入大量噪声怎么改？

**AI 参考回答**　先排查重复和错误过滤，再按相关度阈值、重排、来源多样性筛选，监控误删证据量。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 289　精确业务查询为什么有时不经过 RAG？

**AI 参考回答**　订单状态等需强时效的数据直接调用权威接口。非结构化文档问答再使用检索增强。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 290　三路召回怎样把候选缩到最终证据？

**AI 参考回答**　分别召回并过滤权限，按文档 ID 去重融合，截取候选交重排，再按预算保留高质量片段。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 291　怎样处理召回结果集中在同一批近重复文档的问题？

**AI 参考回答**　检查重复入库与向量分布，按来源去重或限制单文档配额，再做多样性重排。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 345　RRF 里的平滑常数 k 怎么选？

**AI 参考回答**　较小值更强调头部排名，较大值减弱名次差异。固定候选规模，在开发集上比较不同取值。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 521　多跳检索越深越不准，怎么限制误差传播？

**AI 参考回答**　先做实体消歧，用关系类型约束扩展，限制跳数和候选宽度，逐跳验证证据。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 522　怎样控制 Agentic RAG 的 P99 延迟？

**AI 参考回答**　给全链路设截止时间，限制检索轮次和重排量，证据充分时提前退出，预算不足时回退单轮检索。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 541　文件索引与向量检索有什么区别？

**AI 参考回答**　路径、文件名和词项索引适合明确线索，向量索引适合语义近似。根据查询类型决定入口。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

## 542　同一实体有方言名和别称，向量检索一定识别得出吗？

**AI 参考回答**　低频别称可能没有可靠表示。补充标准实体 ID 与别名词典，用有歧义的样例测误合并。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

## 543　十亿级鱼名怎样识别同类实体？

**AI 参考回答**　先按学名、地域和分类缩小候选，再融合别名匹配与语义相似度，歧义项保留人工复核。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

## 573　不同产品的说明书段落相似，怎样避免串产品？

**AI 参考回答**　将产品型号和版本写入元数据，检索前限定适用范围。用户没说明型号且答案有差异时先问。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

## 574　Query Rewrite 如何防止旧话题污染当前搜索？

**AI 参考回答**　只引用与当前指代相关的已确认实体。保留原问并行召回，检测话题切换后重置历史约束。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

## 575　检索型 Agent 什么时候应该停止继续搜索？

**AI 参考回答**　必须回答的子问题已有可靠证据时结束。新增证据趋近零或预算到限时停止并披露缺口。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

## 576　普通 RAG、GraphRAG 和 LLM Wiki 如何选择？

**AI 参考回答**　段落查证优先普通检索，多跳关系可用图结构，经常复用的综合知识可预整理成带来源的 Wiki。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

## 597　FAISS 和 Elasticsearch 在向量检索中的角色有何区别？

**AI 参考回答**　FAISS 是向量索引库，服务治理需自行补齐。Elasticsearch 提供分布式索引、过滤和文本检索。

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

## 598　HNSW 如何找到近似邻居？

**AI 参考回答**　从稀疏上层图快速接近目标，在底层扩展候选并保留近邻。扩大查询候选集通常提高召回并增加延迟。

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

## 605　HNSW 调快以后如何确认漏了什么？

**AI 参考回答**　用同一批查询做精确近邻基线，计算候选重合率，重点检查低频实体、过滤条件和关键证据的损失。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

## 606　售后术语难区分，怎样构造 Embedding 微调样本？

**AI 参考回答**　把用户问法与适用条款配对，选措辞相近但政策不同的条款作困难负例，人工排除误标。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

## 610　不断提高召回数量能否持续提高回答质量？

**AI 参考回答**　相关证据覆盖逐渐饱和，噪声与截断成本却继续增长。按不同 K 的端到端指标选拐点。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-first-round-948634862812946432/)

## 641　父子 Chunk 检索如何兼顾定位与语境？

**AI 参考回答**　小块参与相似度检索，命中后按父 ID 提取完整段落。合并重复父块并限制总长度。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 732　用 FAISS 时如何判断是否需要换成支持实时更新的向量服务？

**AI 参考回答**　测增删到可检索的延迟。需要并发写入、持久化和过滤时，可对比 Milvus 或 Qdrant 的维护成本。

[实在智能 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shizai-agent-first-round-2945407/)

## 746　表格按行向量化与只检索表元数据分别适合什么问题？

**AI 参考回答**　元数据适合找表和字段，行向量可定位描述相似的记录。精确统计仍交给查询引擎。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-llm-app-intern-second-956864038468648960/)

## 749　BGE-M3 的选型理由怎么验证？

**AI 参考回答**　它支持多语种及稠密、稀疏和多向量检索。在目标语料上比较召回、延迟与索引大小再取舍。

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

## 753　相似度阈值和 Top-K 如何联合调参？

**AI 参考回答**　在有答案和无答案两类查询上扫描阈值与条数，同时看证据覆盖、误召和上下文成本。

[超聚变 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xfusion-ai-llm-948249299312242688/)

## 760　什么检索场景可以先不用向量召回？

**AI 参考回答**　查询主要为错误码、路径和精确标识符时，倒排加字段过滤更可控。用漏召样本判断是否需要语义补充。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

## 857　长查询除了压缩还可以怎样处理？

**AI 参考回答**　拆成实体、限定条件和多个子问题，分别检索并合并，保留原查询做对照以避免语义漂移。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-first-round-2929899/)

## 884　Self-query 检索器怎样处理带条件的自然语言？

**AI 参考回答**　拆出语义查询和结构化过滤表达式，校验字段与运算符，再转换成检索后端支持的条件。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

## 948　查询改写与子问题拆分要调用两次模型吗？

**AI 参考回答**　简单问题可一次返回改写和子问题数组，后一步依赖检索结果时再分轮。比较首答延迟和子问题覆盖率。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)

## 979　搜索数据权限，代码却只写 RBAC，怎么找到相关实现？

**AI 参考回答**　用领域词典扩展术语，在代码符号和注释中混合检索，再核对角色与权限映射是否匹配需求。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)

## 980　维 C 和水果有关系却未必语义相似，如何召回？

**AI 参考回答**　把关系显式表达为含维 C 的食物，利用属性索引或知识图谱沿含有关系取候选，再校验来源。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)

## 993　千万级文档检索只调向量库参数为何可能无效？

**AI 参考回答**　若精确搜索也找不到证据，瓶颈在文档覆盖、切块、表示或过滤。先对照精确搜索再优化近似索引。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
