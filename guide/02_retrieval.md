# RAG 与知识库 · 62 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 18 题](#easy) → [中等 · 33 题](#medium) → [困难 · 11 题](#hard)

<a name="easy"></a>

## 简单 · 18 题

### 015　Markdown、TXT 和 PDF 的切块策略有什么差别？

**简单 · AI 参考回答**　**三种格式的差别在于能信任什么边界。Markdown 有显式结构，TXT 主要靠段落，PDF 还得先恢复阅读顺序。**

同一段安装说明，Markdown 可以让命令和所属小标题留在一起。TXT 可以先按空行分段，段落太长再按句拆。双栏 PDF 如果直接逐行取字，可能把左栏命令和右栏警告拼成一句，得先分栏，扫描页还要做 OCR。

最后再按实际分词器控制长度，保留标题路径、页码或原文偏移。验收时抽查能否同时找回命令和执行前提。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 016　Markdown 没有标题，怎么切分？

**简单 · AI 参考回答**　**没有标题的 Markdown 仍有结构，我会先保护代码块、列表和段落，再考虑按语义切分。**

例如“满足以下条件才可退款”下面有三条列表。若每条单独切，检索到“七日内”时就看不出它限制的是什么。列表过长时，可以让每个子块带上引导句。

连续长文才考虑根据相邻句的主题变化找边界。用跨段问题比较能否找齐条件，收益不足以抵消额外计算时就保留规则切分。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 递归切分与中文标点](https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter)
- 开源实现　[LangChain · 按分隔符递归拆分](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/character.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

### 108　如何描述 RAG 项目的数据规模？

**简单 · AI 参考回答**　**描述 RAG 规模时，我会把原始资料量、可检索数据量和实际服务负载分开报。**

假设清洗后有 100 万个片段，每段一条 768 维的 float32 向量。仅向量就占 100 万乘 768 乘 4 字节，约 3.07 GB。索引结构、原文、元数据和副本要另算，压缩后以实际占用为准。

面试时还应交代统计日期、去重口径、日增量和高峰查询量。同样是十万份文件，一页通知和几百页的设备手册对系统的压力完全不同。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 109　一次 RAG 检索需要多久，如何测量？

**简单 · AI 参考回答**　**我会从服务收到问题计到可用证据交给生成模型，把这段检索延迟和最终回答延迟分开报告。**

比如关键词和向量搜索同时发出，分别耗时 40 和 90 毫秒。如果必须等两路都返回，这段约占 90 毫秒。前面的查询改写、向量编码，以及后面的融合和重排还要按实际时序计算。

压测时固定语料规模与召回目标，区分缓存命中、并发和过滤条件，报告 P50、P95、P99 与超时率。端到端分位数要从整条请求测，不能把各阶段的 P95 直接相加。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[Milvus 2.2 历史压测 · 副本、并发与延迟](https://milvus.io/docs/zh/benchmark.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 110　资料很少，还有必要搭建 RAG 吗？

**简单 · AI 参考回答**　**资料少时我会先测直接提供全文，只有筛选、更新或追溯确实带来收益，才增加检索环节。**

一本十页的手册如果每次都要通读，全文输入可能比切块更容易保住上下文。换成十份客户合同，哪怕总字数更少，也必须先按身份挑出能看的文件。这个筛选可能用数据库就能完成。

用同一组问题比较全文、关键词搜索和向量检索，观察答对率、引用准确性、延迟与费用。文档数少并不自动意味着检索划算或不划算。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangChain · 检索后压缩](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/contextual_compression.py)
- 论文与评测　[长上下文与 RAG 的成本和质量比较](https://arxiv.org/html/2407.16833v1)（正文选读）在论文的模型与数据集上，长上下文有质量优势，检索通常降低输入开销。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 111　下载原始资料后，入库前先做什么？

**简单 · AI 参考回答**　**原始资料先过两道检查，确认允许使用，再确认解析出来的内容忠实于原件。**

比如一份报价单能正常打开，提取后却把“元／箱”排到了下一行。仅检查文件非空发现不了这种错。我会按文件类型抽样，对照原页检查表头、单位、阅读顺序和乱码，异常页隔离后再处理。

同时保留来源、授权范围、版本、文件指纹和清洗记录。以后有人质疑价格，就能从答案一路追查到当时使用的原件。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 112　完成清洗和切块后如何入库？

**简单 · AI 参考回答**　**清洗和切块之后，要让每个片段都能被检索、能回到原文，也能在失败后安全重写。**

我会给文档保留稳定 ID，用版本和片段位置标识具体块，附上权限、来源与偏移。批量编码后写入向量索引，按需要同步关键词索引，并保存片段到原文的映射。

例如预期 100 块只成功写入 98 块，就先别把新版标为可用。按原 ID 补写两块，核对维度、数量和典型查询，再切换可见版本。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 159　Recall@K、首个命中排名和证据完整性各看什么？

**简单 · AI 参考回答**　**Recall@K 看找回多少，首个命中排名看第一条有用证据出现多早，完整性看证据能否共同支撑答案。**

假设有四段相关材料，前三条结果里第 1、3 条各命中一段。Recall@3 是 2/4，也就是 50%，首个命中排第 1。若这两段只写了一般退款期限，却没覆盖用户商品的例外条件，就还不能判断能否退款。

反过来，四段材料如果有三段在重复同一条规定，召回率不高也可能已经够答。要评估答案是否有依据，还得按必需事实逐项检查。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 199　完整 RAG 链路包含哪些步骤？

**简单 · AI 参考回答**　**RAG 有两条相连的链路，离线把资料建成可检索的证据，在线针对问题找证据，再据此生成可核对的回答。**

比如问“这笔订单能否退货”。入库时解析政策、按条款切块，记录版本、权限和出处，建立索引。查询时先确定地区和订单日期，再检索适用条款，合并重排，把一般规则和例外一起交给模型，回答附上原文引用。

如果漏答例外，先看原文有没有入库，再看它是否进入候选、是否被重排淘汰、最终是否被模型忽略。每一处对应的修法都不同。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 204　业务知识何时放 RAG，何时写进 Skill？

**简单 · AI 参考回答**　**业务事实需要随时查证时放进检索库，反复执行的判断与操作步骤适合写成 Skill。**

比如退款助手要先确认订单和地区，再查适用政策，核对例外并输出理由。这套方法可以写进 Skill。具体退货期限和活动条款则按订单日期检索，否则政策一变就要到多份操作说明里找旧数字。

如果需要的是实时可退余额，就直接查交易系统。真正发起退款时仍由服务端核验权限和金额，文档与 Skill 都不能替代授权。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Self-RAG · 按需检索与自评](https://arxiv.org/html/2310.11511v1)（正文选读）研究使用训练得到的反思标记，普通提示循环不能直接套用其效果。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

### 230　切块过大和过小分别有什么代价？

**简单 · AI 参考回答**　**块太小，容易找到结论却漏掉条件，而块太大，一次命中就可能占掉其他证据的位置。**

比如手册写着“七天内可以退货”，下一段列了拆封后的例外。分得太细，用户问能不能退时可能只拿到第一句。整章一起返回，又会把换货、维修和运费都塞进来。

我会先用短块定位，再按需要补齐同一条款的上下文。比较方案时固定总输入预算，看规则和例外能否同时找齐，而不只看有没有命中“退货”。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 分块补充上下文及重排实验](https://www.anthropic.com/engineering/contextual-retrieval)
- 开源实现　[LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

### 445　长上下文模型会取代 RAG 吗？

**简单 · AI 参考回答**　**长上下文能让部分任务直接读全文，但面对持续更新的大型知识库，仍然需要检索来选出这次该读的材料。**

比如比较一份合同里散落在正文和附件中的付款条件，全文能放下时，直接读可以避免漏检附件。换成从几万份合同里查某个客户的有效条款，首先要限定访问范围、客户和版本，再挑出相关合同。

两种方法可以组合。先检索定位文件，再用长窗口阅读整份文件。选型时用同一批跨段问题测漏答率、延迟和单次费用。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LlamaIndex · 分数过滤、相邻节点和长上下文排序](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/postprocessor/node.py)
- 论文与评测　[长上下文与 RAG 的成本和质量比较](https://arxiv.org/html/2407.16833v1)（正文选读）在论文的模型与数据集上，长上下文有质量优势，检索通常降低输入开销。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 528　知识库场景为什么用 RAG 而不直接微调？

**简单 · AI 参考回答**　**知识库问答通常优先选 RAG，因为事实需要更新、撤销和追溯，放在外部资料里更容易做到这三点。**

比如会员退费期限从 30 天改成 14 天。检索系统可以保留两版规则，按订单适用日期选择，并把条款给用户看。即使模型训练时见过新版，也很难仅凭一次回答核实它采用了哪一版。

如果正确条款每次都能找到，模型却总分不清“申请日期”和“到账日期”，就值得用标注样本改进指令或尝试微调。先定位错误发生在取证还是理解环节。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)
- 论文与评测　[RAG 与无监督微调的知识更新对照](https://arxiv.org/html/2312.05934v1)（正文选读）研究比较的是无监督微调和 RAG，结论不能直接外推到所有后训练方法。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

### 533　什么条件下知识库问答才算用到了 Agent？

**简单 · AI 参考回答**　**知识库问答有没有用到 Agent，要看模型能否根据已有证据决定下一步查什么、怎么查，或者是否已经可以回答。**

比如查设备故障，第一轮只找到一份通用说明。模型读到不同固件版本的处理方式不同，于是先向用户确认版本，再检索相应手册。这一步补查是模型根据缺口决定的。

如果程序规定每次都改写问题、查两次库、合并答案，依然是固定工作流。看执行轨迹时，我会找出具体是哪一步由模型选了路径。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Self-RAG · 按需检索与自评](https://arxiv.org/html/2310.11511v1)（正文选读）研究使用训练得到的反思标记，普通提示循环不能直接套用其效果。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

### 548　RAG 做成固定流程还是可选工具？

**简单 · AI 参考回答**　**强制要求引用依据的任务适合固定检索，只有部分请求需要外部资料的助手可以按需调用。**

同一个售后助手，用户让它把已写好的回复改短，通常可以直接做。用户问“这款商品拆封后能退吗”，就要强制核对适用条款，找不到依据时不能凭印象承诺。

我会分别统计该查却没查的比例和不必查却调用的比例。前者暴露错误承诺的风险，后者反映多花的时间和费用。即使强制检索，也要验证找回的条款是否支持结论。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Self-RAG · 按需检索与自评](https://arxiv.org/html/2310.11511v1)（正文选读）研究使用训练得到的反思标记，普通提示循环不能直接套用其效果。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

### 700　文档提前做 Embedding 会改变检索准确率吗？

**简单 · AI 参考回答**　**提前计算文档向量本身不会降低检索准确率，前提是两种方式使用相同的向量和检索规则。**

假设同一段文字昨天入库时编码一次，今天查询时又现场编码一次。如果两次向量一致，它与同一个查询向量的余弦相似度就不会因为计算时间不同而变化。

如果上线后排名变了，我会先对比文本版本、分词截断、模型和归一化设置，再用同一批向量跑精确搜索，排查量化或近似索引造成的差异。分数相同的候选还要看并列排序规则。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Milvus · 向量距离和相似度](https://milvus.io/docs/metric.md)
- 开源实现　[FlagEmbedding · 查询编码和向量归一化](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/inference/embedder/encoder_only/base.py)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[智源 BGE-M3 · 混合检索与重排示例](https://github.com/FlagOpen/FlagEmbedding/blob/master/research/BGE_M3/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

### 716　召回单段后如何补全它所属章节？

**简单 · AI 参考回答**　**检索时用小段精确定位，命中后用父章节 ID 和段落序号找回解释这段话所需的上下文。**

比如命中“超过 48 小时不再受理”，单看这句话不知道从哪一刻起算。先取所属标题和前一段，发现起点是签收时间，再读后一段确认是否有节假日例外。

入库时就要保存文档版本、章节路径和段落顺序。多个命中落在同一章节时先合并重复范围，章节过长就按需扩展。补取原文时仍要检查权限。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · ParentDocumentRetriever 父子 ID 映射](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/parent_document_retriever.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 946　1000 个 token 按 400 切块，最后 200 要补齐吗？

**简单 · AI 参考回答**　**如果 400 是每块的长度上限，最后 200 个 token 可以直接保留，是否补前文取决于语义是否完整。**

不考虑重叠时，1000 个 token 可以切成 400、400、200。尾块若是一段完整的操作说明，就可以单独建索引。若开头是“上述情况除外”，则需要带上它限定的规则，或者在命中时回查父段。

为了凑满 400 而机械复制前 200 个 token，可能让两个近似片段同时挤进前几名。模型批处理时为对齐张量长度做的 padding 是另一件事。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)

<a name="medium"></a>

## 中等 · 33 题

### 017　项目里的 chunk size 是怎么定的？

**中等 · AI 参考回答**　**我会用真实问题测出能容纳完整证据、又不挤掉其他证据的块长。**

比如退货政策的答案往往包含期限和例外。我会先标出原文中必须同时出现的句子，再用实际分词器试 256、512、1024 token 等候选值。固定检索器和最终输入预算，先比较块长，再单独调重叠量。

如果短块容易命中却总丢例外条款，可以先召回短块，再补相邻段落。最终用回答正确率、证据覆盖和索引成本选型，这几档数值只是实验起点。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 018　RAG 召回差时，排查顺序是什么？

**中等 · AI 参考回答**　**我会跟踪一条已知正确的证据，找到它第一次从检索链路里消失的位置。**

例如搜索“试用期能否休年假”。先核对有效制度里确有这条规定，解析后没有漏页，查询用户也有权读取。再查切块是否把试用期和例外拆开，在同一权限范围内，分别看原查询、改写查询的召回结果及重排后的名单。

若同一向量做精确搜索能命中、近似搜索却漏掉，就查索引参数。若证据已经进入最终上下文，答案却说反了，就该查生成和引用，继续调召回解决不了这个问题。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 019　检索到两段相互矛盾的材料，模型该信哪段？

**中等 · AI 参考回答**　**冲突证据要先判断适用范围，再比较来源权威性，检索分数只能说明内容相关。**

例如两份材料分别说“七天可退”和“拆封后不可退”。先确认是不是同一种商品、同一地区、同一生效期。若第二条是该商品的明确例外，就应同时说明一般规则和例外，再确认用户是否拆封。

如果两份有效文件在同一范围内确实相互矛盾，按业务规定的来源优先级处理。没有裁决依据时列出冲突原文，交给规则负责人确认。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[知识冲突实验 · 外部证据与参数记忆](https://arxiv.org/html/2305.13300v1)（正文选读）实验中，外部材料与模型已有知识冲突时，模型并不总能遵循给定材料。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

### 020　知识库更新后，怎样判定旧内容应该失效？

**中等 · AI 参考回答**　**旧内容何时失效由业务生效规则决定，上传时间只能说明系统何时收到它。**

比如 6 月 20 日上传一份 7 月 1 日生效的新政策。两版先同时建索引，用稳定的来源 ID 关联，按业务日期过滤。6 月的订单可能仍适用旧版，不能上线新版就把旧条款全部删掉。

换版时检查检索结果和答案缓存。撤销权限则必须立即拦截访问，即使物理索引还没清理完，也不能继续返回旧内容。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LangChain v0.3 · 来源 ID、强制更新与过期清理](https://github.com/langchain-ai/langchain/blob/v0.3/libs/core/langchain_core/indexing/api.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

### 113　怎么让新增数据动态进入知识库？

**中等 · AI 参考回答**　**新增内容可以靠变更事件快速入库，再用周期性对账处理漏掉或乱序的事件。**

比如同一份手册连续上传两版。任务按文档 ID 和版本处理，指纹未变的正文可复用向量。若旧任务更晚跑完，发布前要比较当前版本，防止旧结果重新覆盖新版。

重复投递按同一片段 ID 写入，删除和权限变更也要单独同步。即使正文指纹没变，访问范围变化仍然必须生效。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LangChain v0.3 · 来源 ID、强制更新与过期清理](https://github.com/langchain-ai/langchain/blob/v0.3/libs/core/langchain_core/indexing/api.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 114　怎样检查知识库的 Metadata 是否正确？

**中等 · AI 参考回答**　**Metadata 要同时验证字段值是否真实，以及这些值能否把不该出现的结果挡在外面。**

可以放入两份标题相同、内容相似但租户不同的手册，再给同一租户增加一个旧版本。先和原件核对租户、版本、有效期，再分别以两个身份查询，检查召回候选和最终引用。

我还会故意删掉一条记录的租户字段。若它因此成了所有人都能查到的公共文档，字段校验和访问过滤都要修。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 149　不同分块方案如何横向比较？

**中等 · AI 参考回答**　**比较切块方案时，我会把正确证据标在原文上，再分别按固定返回条数和固定输入预算做实验。**

假设答案依赖一条退款规则和两项例外。切块变了，原来标注的块 ID 会失效，但原文区间仍然能映射回来。固定前五条可以比较排序效果，固定两千 token 则能看出大块是否挤掉了例外。

固定其他环节后，比较完整证据覆盖、最终回答正确率和索引体积。重叠块重复命中同一条证据只算一次。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 183　按标题分块后大小悬殊，怎么办？

**中等 · AI 参考回答**　**我会把标题当作语义边界，再用长度预算决定章节内部怎么拆、相邻短段能不能合。**

例如“退款”一章有几十页，可以按子标题和段落细分，每块带上“售后／退款／特殊商品”这样的路径。只有一句话的例外条款，应尽量和它限定的规则放在一起。

表格超长时按整行拆并重复表头。即使两段都很短，只要权限、版本或主题不同，就不能为了凑长度合并。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · Markdown 标题与段落合并](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/markdown.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

### 188　文档引用怎样精确定位到页面高亮？

**中等 · AI 参考回答**　**精确高亮依赖解析时保留下来的原文位置，生成模型只需要指出使用了哪条证据。**

例如同一句免责说明在第 2 页和第 8 页都出现。给证据绑定文档版本、页码和页内文本区间，服务端按证据 ID 取回原文及对应坐标，前端随缩放和旋转转换位置。跨行文字要保留多块高亮区域。

OCR 纠错后字符位置可能变化，必须保存清洗文本到原页的对照。对不准时只跳到对应页，避免高亮另一条看似相同的证据。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[PyMuPDF · 文本定位与高亮](https://pymupdf.readthedocs.io/en/latest/recipes-text.html)
- 开源实现　[PyMuPDF · search_for 和高亮标注](https://github.com/pymupdf/PyMuPDF/blob/main/src/__init__.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[金蝶 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kingdee-agent-dev-first-round-2914937/)

### 205　未经整理的外部文档如何切块？

**中等 · AI 参考回答**　先从少量样本识别格式与结构，去除页眉、导航等重复噪声，保留标题、列表、图表说明及段落顺序。按内容类型切分并标出解析置信度，低质量页先修复，避免把错误结构带入向量库。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

### 211　让 LLM 修正文本，如何防止误改原文？

**中等 · AI 参考回答**　保存原始文本和坐标，把模型修正作为单独版本。要求输出可定位的局部差异，对金额、日期、单位和否定词设置保护。可疑修改交人工核对，引用时允许回看原页。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyMuPDF · 文本定位与高亮](https://pymupdf.readthedocs.io/en/latest/recipes-text.html)
- 开源实现　[LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

### 217　检索资料与模型已有知识冲突怎么办？

**中等 · AI 参考回答**　先判断检索证据是否权威、有效且对应当前对象。对企业制度等有明确来源的问题，要求按有效条款回答并附依据。证据不足或互相矛盾时说明不确定性，不让模型凭熟悉程度选边。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[知识冲突实验 · 外部证据与参数记忆](https://arxiv.org/html/2305.13300v1)（正文选读）实验中，外部材料与模型已有知识冲突时，模型并不总能遵循给定材料。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 250　Redis 和 Elasticsearch 都能存向量，怎么选？

**中等 · AI 参考回答**　先看现有数据和查询。Redis 可给哈希或 JSON 字段加向量索引，适合已有在线键值访问的服务。Elasticsearch 可复用全文检索和过滤能力。按真实更新量、过滤选择率、内存和延迟压测两者。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis · 向量索引、更新与过滤](https://redis.io/docs/latest/develop/ai/search-and-query/vectors/)
- 开源实现　[Faiss · IndexFlat 精确搜索接口](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexFlat.h)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 272　什么查询值得启用图检索？

**中等 · AI 参考回答**　需要沿多层关系找证据、解释实体间路径，或总结整个语料中的主题时值得评估图检索。单条政策查找先用文本检索。图谱若实体归并或关系抽取不可靠，跨跳推理会放大错误。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 全局和局部查询](https://microsoft.github.io/graphrag/query/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[GraphRAG · 全局问题与社区摘要](https://arxiv.org/html/2404.16130v1)（正文选读）研究比较了不同层级的社区摘要，主要面向全库归纳问题。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[阳光保险 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sunshine-insurance-ai-app-first-round-2928627/)

### 321　RAG 如何筛选证据来抑制幻觉？

**中等 · AI 参考回答**　先过滤不适用的来源、重复段和过期版本，再按问题拆出必需事实，逐项选择支持片段。生成后检查关键断言与引用是否对应，缺少证据时补检索或保留未回答项。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[CRAG · 评估和修正检索](https://arxiv.org/html/2401.15884v1)（正文选读）研究先判断检索质量，再按证据是否可靠调整后续处理。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

### 475　Agent 在哪一轮触发 RAG 更合理？

**中等 · AI 参考回答**　先判断当前缺少哪项信息。明确依赖制度文档的请求可在首轮检索，只有执行后才知道错误码的任务应在观察到结果后再查。已有有效证据时复用，目标或版本变化时重新检索。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Self-RAG · 按需检索与自评](https://arxiv.org/html/2310.11511v1)（正文选读）研究使用训练得到的反思标记，普通提示循环不能直接套用其效果。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

### 530　换 Embedding 模型需要重建全部向量吗？

**中等 · AI 参考回答**　如果新旧模型不共享同一向量空间，即使维度相同也要重算文档向量。原文和未变化的切块通常可以复用。建新索引并让查询使用匹配的编码器，验证后切换，保留旧模型与索引用于回滚。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[FlagEmbedding · 查询编码和向量归一化](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/inference/embedder/encoder_only/base.py)
- 论文与评测　[BGE-M3 · 多语、多表示与多粒度](https://arxiv.org/html/2402.03216v1)（正文选读）同一模型提供多种表示，比较时应固定语料并单测各路的增量。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

### 532　如何发现引用链接存在但并不支持答案？

**中等 · AI 参考回答**　将答案拆成可验证的断言，逐条只对照它引用的段落，判断支持、矛盾或信息不足。特别核对数字、否定条件与适用范围。引用是否存在、是否支持结论和是否覆盖全部关键事实要分别统计。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

### 549　Embedding、重排和主模型怎样分别选型？

**中等 · AI 参考回答**　用真实任务把三段分开测。嵌入看候选覆盖和编码开销，重排在固定候选上看重要证据能否前移，生成在固定证据上看正确性与忠实度。最后联合测首字延迟和每次成功回答成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[FlagEmbedding · AbsReranker 句对评分](https://github.com/FlagOpen/FlagEmbedding/blob/master/FlagEmbedding/abc/inference/AbsReranker.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[智源 BGE-M3 · 混合检索与重排示例](https://github.com/FlagOpen/FlagEmbedding/blob/master/research/BGE_M3/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

### 553　提取知识库关键词时用算法还是大模型？

**中等 · AI 参考回答**　若关键词必须出现在原文，可先从候选短语做统计筛选或用嵌入排序。需要归一行业别称或概括主题时再试模型，区分抽取词和生成词。以人工相关性及检索增益决定额外费用是否值得。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[KeyBERT · 关键词候选与嵌入](https://maartengr.github.io/KeyBERT/)
- 开源实现　[KeyBERT · extract_keywords](https://github.com/MaartenGr/KeyBERT/blob/master/keybert/_model.py)
- 论文与评测　[EmbedRank · 单文档无监督关键短语抽取](https://arxiv.org/html/1801.04470v1)（正文选读）EmbedRank 探索关键短语的语义相关性与候选多样性。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/guangzhou-ai-dev-intern-2947308/)

### 701　简历版式各异，如何按工作经历建库？

**中等 · AI 参考回答**　先恢复版面与阅读顺序，把任职区间、企业和岗位绑定到同一段经历，项目描述保留原文位置。按时间和技能条件过滤后做语义匹配，重叠任职区间先合并再算年限，避免重复累计。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

### 702　模型负责抽取和切块，怎样保证多次处理稳定？

**中等 · AI 参考回答**　要求模型返回原文区间和结构字段，用程序检查边界越界、空块、重叠及覆盖。固定模型和模板后重复解析一批复杂样本，对比边界漂移与字段准确率。结构异常时回退到规则切分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · 块合并、重叠和原文偏移](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

### 730　哪些知识值得内化到参数，哪些留在检索端？

**中等 · AI 参考回答**　高频、稳定的表达模式和任务步骤可以通过训练改善。经常变化、要求引用或可撤销的具体事实留在检索端。决定是否训练前，比较更新周期、训练费用、线上检索成本和旧知识纠错代价。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LlamaIndex · 节点向量化与写入](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/indices/vector_store/base.py)
- 论文与评测　[RAG 与无监督微调的知识更新对照](https://arxiv.org/html/2312.05934v1)（正文选读）研究比较的是无监督微调和 RAG，结论不能直接外推到所有后训练方法。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

### 736　本体化和把业务文档写完整再做 RAG 有何差异？

**中等 · AI 参考回答**　本体显式定义对象类型、关系与约束，能让系统检查关系是否允许并沿关系查询。普通 RAG 可提供丰富说明，但需要临时从文本推断联系。两者可以组合，用结构限定范围，再回原文取证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[KAG · 领域知识与逻辑推理](https://arxiv.org/html/2409.13731v1)（正文选读）KAG 维护文本块与知识结构的双向索引，用于回查证据和关系推理。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 737　哪些业务对象值得优先建本体？

**中等 · AI 参考回答**　先列业务中反复出现、跨系统复用且影响决策的对象，例如订单、商品和退款单。确定稳定标识、关系方向和数量约束。用实际查询验证新增关系是否减少歧义，低频描述先留在文档。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[KAG · 领域知识与逻辑推理](https://arxiv.org/html/2409.13731v1)（正文选读）KAG 维护文本块与知识结构的双向索引，用于回查证据和关系推理。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 745　文档问答项目只允许单文件上传，扩成多文件要改什么？

**中等 · AI 参考回答**　给文件独立的 ID、权限、版本和解析状态，异步处理并允许单文件重试。跨文件检索先限定授权集合，再合并和去重。回答逐条关联文件与页码，部分文件未完成时明确提示覆盖范围。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-agent-dev-first-round-946533354818535424/)

### 747　PDF 识别方案怎么根据文档特点选？

**中等 · AI 参考回答**　先按原生文字、扫描、多栏、公式和表格分层抽样。可读取文字层时先测原生提取，扫描页再用 OCR。比较字符错误、阅读顺序、表格结构和单页耗时，按页面类型路由。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyMuPDF · 文本定位与高亮](https://pymupdf.readthedocs.io/en/latest/recipes-text.html)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

### 773　CSV 进入知识库时怎样避免列错位和含义丢失？

**中等 · AI 参考回答**　用 CSV 解析器按实际方言处理分隔符、引号和字段内换行。检查重复表头和列数异常，特别留意 DictReader 对多列、缺列的默认处理。保存列名、单位和逻辑行号，不能直接按逗号拆分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python · CSV 方言和 DictReader](https://docs.python.org/3/library/csv.html)
- 开源实现　[CPython · DictReader 多列和缺列处理](https://github.com/python/cpython/blob/main/Lib/csv.py)
- 论文与评测　[Chain-of-Table · 表格操作与推理](https://arxiv.org/html/2401.04398v1)（正文选读）论文将表格操作显式纳入推理过程，没有验证所有业务表格场景。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qianwen-ai-app-first-round-942167972557119488/)

### 821　用户明确问旧版本时怎样防止查询改写成最新版本？

**中等 · AI 参考回答**　从原始问题独立提取版本号和时间条件，作为不可被改写覆盖的过滤约束。语义改写只处理剩余描述。若旧版缺失，返回未找到对应版本，不能默认切换到新政策。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 布尔查询与过滤条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query)
- 开源实现　[LangChain v0.3 · SelfQueryRetriever 查询翻译](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/self_query/base.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[Milvus 工程示例 · 标量过滤与迭代过滤](https://milvus.io/docs/zh/filtered-search.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

### 883　大表格跨越多个 chunk，怎样让单块仍能读懂？

**中等 · AI 参考回答**　尽量按完整行切分，每块附表名、列头、单位和行区间。表格过宽时按列组切，重复主键以便关联。跨块求和或排序应回到完整结构化数据计算，避免只统计召回片段。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按预算切表并带回表头](https://github.com/docling-project/docling-core/blob/main/docling_core/transforms/chunker/hybrid_chunker.py)
- 论文与评测　[Chain-of-Table · 表格操作与推理](https://arxiv.org/html/2401.04398v1)（正文选读）论文将表格操作显式纳入推理过程，没有验证所有业务表格场景。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

### 932　研发知识库应该定时还是事件触发更新？

**中等 · AI 参考回答**　合并提交、接口发布或文档变更触发增量索引，定时对账补漏。按仓库、分支和提交号记录来源，删除时同步失效旧片段。对发布后多久能搜到新接口设监控，定期回放历史查询。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LangChain v0.3 · 来源 ID、强制更新与过期清理](https://github.com/langchain-ai/langchain/blob/v0.3/libs/core/langchain_core/indexing/api.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

### 943　RecursiveCharacterTextSplitter 处理中文有哪些注意点？

**中等 · AI 参考回答**　按优先级寻找能拆开文本的分隔符，对超长片段递归使用更细边界，再按长度合并。中文加入句号、问号、分号等，避免只依赖空格。模型预算以 token 计时需配置对应长度函数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 递归切分与中文标点](https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter)
- 开源实现　[LangChain · 按分隔符递归拆分](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/character.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[哔哩哔哩 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bilibili-ai-agent-development-first-round-933730597812334592/)

### 947　Markdown 中的图片和无序列表怎样入库才不拖慢保存？

**中等 · AI 参考回答**　列表按层级保存父项和子项，图片先记录位置、链接和替代文本。保存正文后以异步任务补 OCR 或图像描述，按图片指纹复用解析结果。索引标明图片状态，便于区分未处理与无内容。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[LangChain · Markdown 标题与段落合并](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/markdown.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)

<a name="hard"></a>

## 困难 · 11 题

### 115　更新索引怎样避免停服？

**困难 · AI 参考回答**　**不停服换索引的关键是旧索引继续服务，新索引追平构建期间的变化后再切流量。**

比如从一个确定的变更序号开始构建新索引，同时记录后续新增、修改和删除。追平后对比典型查询、权限和延迟。用 Elasticsearch 时，可用一次别名请求原子切换读入口。对移除旧指向设置 must_exist，避免旧目标缺失时仍添加新目标，并检查各项结果。

切回旧别名前要确认它也接收了切换后的写入，否则回滚会让新数据消失。若换了向量模型，查询编码器也要与索引配套切换。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Elastic · 多动作别名切换](https://www.elastic.co/docs/manage-data/data-store/aliases)
- 开源实现　[Elasticsearch · applyAliasActions](https://github.com/elastic/elasticsearch/blob/main/server/src/main/java/org/elasticsearch/cluster/metadata/MetadataIndexAliasesService.java)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 169　项目里的知识图谱如何构建？

**困难 · AI 参考回答**　**构建知识图谱要从想回答的关系问题出发，先确定实体身份和关系含义，再做抽取。**

例如要查“某批次零件影响了哪些设备”，就要分别标识零件批次、装配记录和设备序列号，明确装入、拆除的方向和时间。两个同名零件不能仅凭名称合并，每条关系还要能回查原始记录。

上线前先抽查单条关系，再用已知设备清单验证整条路径。否则一次错误合并就会把不相关的设备也列为受影响对象。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[LightRAG · 两级图检索](https://arxiv.org/html/2410.05779v1)（正文选读）LightRAG 对具体实体和高层主题采用不同层次的检索。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-dev-first-round-2916102/)

### 170　怎样比较图谱增强和普通 RAG？

**困难 · AI 参考回答**　**我会把单点事实、多跳关系和全局归纳分开测试，判断图谱在哪类问题上值得额外维护。**

例如查零件规格，原文检索就可能够用。追踪某批次经过几次转装后影响哪些设备，才有机会体现关系遍历的价值。用同一版本资料、生成模型和输入预算对照，要求每条路径都能回到原始记录。

除了答案正确率，还要算查询延迟、建图成本和变更后的更新耗时。即使图谱在多跳题上胜出，也可以只把这类问题分流给它。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Microsoft GraphRAG · 全局和局部查询](https://microsoft.github.io/graphrag/query/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[GraphRAG · 全局问题与社区摘要](https://arxiv.org/html/2404.16130v1)（正文选读）研究比较了不同层级的社区摘要，主要面向全库归纳问题。
- 国内开发实践　[Milvus 技术实践 · 向量图 RAG 两阶段重排](https://milvus.io/zh/blog/improving-vector-graph-rag-with-two-stage-jev-reranking.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-dev-first-round-2916102/)

### 232　一份文档多个版本同时有效，怎么检索？

**困难 · AI 参考回答**　将适用地区、产品、版本和有效起止时间作为独立字段。先从请求中解析这些约束，再在有效候选内按相关性排序。多个版本都适用且结论不同，就列出版本差异并追问。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 布尔查询与过滤条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query)
- 开源实现　[LangChain v0.3 · SelfQueryRetriever 查询翻译](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/self_query/base.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[Milvus 工程示例 · 标量过滤与迭代过滤](https://milvus.io/docs/zh/filtered-search.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

### 529　表格跨页时如何切分才能保留语义？

**困难 · AI 参考回答**　先根据表名、列数、表头和页面位置判定是否为续表，确认后再合并跨页行。按完整行切块，并重复必要的列名、单位和分组标题。保留原页坐标，防止相邻的不同表格被错接。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按预算切表并带回表头](https://github.com/docling-project/docling-core/blob/main/docling_core/transforms/chunker/hybrid_chunker.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

### 531　没有人工标注集如何估计召回质量？

**困难 · AI 参考回答**　从已知文档生成可核对的问题，把来源片段作为弱标签，再对真实流量分层抽检。可观察已知证据的命中和回答支持度，但没有完整相关集合时不能宣称测得真实全量召回率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

### 534　并发和文档量同时增长十倍，先压测哪一步？

**困难 · AI 参考回答**　先打基线，再分别放大语料量和并发量，最后叠加。语料变大重点看索引内存和扫描量，并发增加重点看队列、连接池与推理批次。比较相同召回目标下的吞吐、超时率和尾延迟。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[Milvus 2.2 历史压测 · 副本、并发与延迟](https://milvus.io/docs/zh/benchmark.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

### 568　知识持续增长时怎样避免检索质量下降？

**困难 · AI 参考回答**　对增量文档去重、标版本并清理失效项。维护固定问题集与新增知识集，分开看旧问题退化和新内容漏召。发现下降时先比对精确检索，再排查相似文档竞争、过滤与索引参数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[LangChain v0.3 · 来源 ID、强制更新与过期清理](https://github.com/langchain-ai/langchain/blob/v0.3/libs/core/langchain_core/indexing/api.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

### 738　怎样避免本体维护变成少数人的瓶颈？

**困难 · AI 参考回答**　由业务域维护各自定义和典型反例，自动抽取只产生候选。跨域的同名实体、关系变更和约束冲突集中评审。记录版本、来源及受影响查询，发布前回放代表性问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[KAG · 领域知识与逻辑推理](https://arxiv.org/html/2409.13731v1)（正文选读）KAG 维护文本块与知识结构的双向索引，用于回查证据和关系推理。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 748　怎样把问答引用精确高亮到 PDF 里的某句话？

**困难 · AI 参考回答**　解析时把句子 ID 关联到页码及一个或多个四边形，切块后保留映射。前端按缩放和旋转变换坐标。经过 OCR 或清洗的句子应按原始映射定位，无法可靠对齐时只跳到对应页。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyMuPDF · 文本定位与高亮](https://pymupdf.readthedocs.io/en/latest/recipes-text.html)
- 开源实现　[PyMuPDF · search_for 和高亮标注](https://github.com/pymupdf/PyMuPDF/blob/main/src/__init__.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

### 820　知识库无法清洗且多版本冲突，问答层怎么处理？

**困难 · AI 参考回答**　在问答侧增加来源优先级、生效范围和冲突检测。能从时间与对象判定的先过滤，无法判定时并列给出冲突原文并说明需要的条件。用冲突样本检查系统是否会擅自选一个答案。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[知识冲突实验 · 外部证据与参数记忆](https://arxiv.org/html/2305.13300v1)（正文选读）实验中，外部材料与模型已有知识冲突时，模型并不总能遵循给定材料。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)
