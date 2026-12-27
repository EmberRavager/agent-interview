# RAG 与检索 · 62 题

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

## 015　Markdown、TXT 和 PDF 的切块策略有什么差别？

**AI 参考回答**　Markdown 优先保留标题层级，TXT 按段落和句子分组，PDF 先恢复阅读顺序与表格，附页码用于回溯。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 016　Markdown 没有标题，怎么切分？

**AI 参考回答**　先按空行、列表和代码围栏分段，再按长度合并短段。过长段按句子拆分，保留少量重叠并用真实查询验证。

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

## 017　项目里的 chunk size 是怎么定的？

**AI 参考回答**　选几档长度和重叠比例做对照，固定检索与生成预算，比较证据完整性、召回率和答案质量，按文档类型选取。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 018　RAG 召回差时，排查顺序是什么？

**AI 参考回答**　用有标准证据的失败样本逐层看。原文有、切块缺，查解析和分块。块在库里但没进候选，查过滤与召回。候选有、最终没有，查重排和截断。证据已入上下文才查生成。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 019　检索到两段相互矛盾的材料，模型该信哪段？

**AI 参考回答**　核对来源权威性、生效范围和时间，优先使用适用的有效版本。仍冲突就并列证据并明确不确定点。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

## 020　知识库更新后，怎样判定旧内容应该失效？

**AI 参考回答**　按文档 ID 和版本维护有效记录，用内容摘要识别变化。切换到新版本后过滤旧块，再清理索引和缓存。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

## 108　如何描述 RAG 项目的数据规模？

**AI 参考回答**　分别报告原始文档数、切块数、向量维度、索引大小和日增量，区分测试与线上规模。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 109　一次 RAG 检索需要多久，如何测量？

**AI 参考回答**　区分查询编码、召回、融合和重排。给出并发量、冷热缓存条件及 P50、P95 实测值。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 110　资料很少，还有必要搭建 RAG 吗？

**AI 参考回答**　小而稳定的资料可直接放入上下文。按权限筛选、频繁更新或需要精确引用时再考虑检索。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 111　下载原始资料后，入库前先做什么？

**AI 参考回答**　核对来源与使用权限，解析格式并去噪去重，保留文件标识、版本和原始位置。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 112　完成清洗和切块后如何入库？

**AI 参考回答**　为块分配稳定 ID，补充元数据，批量编码并写索引。核对数量和抽样查询结果后发布。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 113　怎么让新增数据动态进入知识库？

**AI 参考回答**　用变更事件或增量扫描触发异步处理，按文档版本幂等写入并追踪失败项。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 114　怎样检查知识库的 Metadata 是否正确？

**AI 参考回答**　校验必填字段和枚举，抽样回查原文，重点核对来源、页码、时间与访问范围。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 115　更新索引怎样避免停服？

**AI 参考回答**　后台构建新索引并补齐期间增量，验证后原子切换别名，暂留旧版本供回滚。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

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

## 149　不同分块方案如何横向比较？

**AI 参考回答**　固定语料、查询、模型和上下文总预算，对比证据覆盖、回答正确率与检索成本。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 150　倒排索引同时命中两个词，能证明原话连续吗？

**AI 参考回答**　只能说明共现。要查词项位置和间距，再回看带时间戳的原文。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 151　BM25 为什么不会一直奖励长片段的重复词？

**AI 参考回答**　词频增益逐渐饱和，长度归一化也会削弱长文档的天然优势。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 152　怎样用一句话找视频中的对应画面？

**AI 参考回答**　把文本和帧映射到对齐的跨模态空间，先找相似帧，再用连续片段验证动作。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 153　有音视频联合嵌入后还保留字幕检索吗？

**AI 参考回答**　保留。人名、型号和原话可精确匹配，视觉信息则补足无对白动作。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 154　视频滑窗的长度和步长各控制什么？

**AI 参考回答**　长度决定每段能覆盖多少语境，步长决定重叠程度、边界命中率和计算量。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 155　如何用时间 IoU 判断视频定位效果？

**AI 参考回答**　预测区间和标注区间的交集时长除以并集时长。越接近 1，定位越准。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 156　怎样用时间 NMS 过滤重复视频候选？

**AI 参考回答**　按相关度取最高分，抑制和它时间重叠过高的窗口，重复直到选够片段。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 157　能将不同片段里的说法和动作拼成同一次演示吗？

**AI 参考回答**　先核对时间连续性、对象和事件身份。只能分别证明时应分开引用。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 158　如何限定模型只能选择已召回的片段 ID？

**AI 参考回答**　把候选 ID 构造成枚举，在解码时屏蔽无法形成合法值的词元，输出后再核验。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 159　Recall@K、首个命中排名和证据完整性各看什么？

**AI 参考回答**　依次衡量相关项覆盖、首个有效结果出现多早、支持结论的证据是否齐全。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 169　项目里的知识图谱如何构建？

**AI 参考回答**　确定实体和关系类型，抽取后做实体对齐与去重，将关系连同原文证据写入图存储。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-dev-first-round-2916102/)

## 170　怎样比较图谱增强和普通 RAG？

**AI 参考回答**　固定语料、模型和预算，分别评测单跳与多跳问题的证据覆盖、正确率、成本和延迟。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-dev-first-round-2916102/)

## 183　按标题分块后大小悬殊，怎么办？

**AI 参考回答**　过长章节按段落再拆，过短同级块合并，并为每块保留标题路径。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 188　文档引用怎样精确定位到页面高亮？

**AI 参考回答**　解析时保存页码和文本偏移或坐标，引用返回版本与片段 ID，前端映射到对应页面。

[金蝶 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kingdee-agent-dev-first-round-2914937/)

## 199　完整 RAG 链路包含哪些步骤？

**AI 参考回答**　离线解析、切块、编码和索引，在线理解问题、检索、重排、组装证据、生成并核对引用。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 204　业务知识何时放 RAG，何时写进 Skill？

**AI 参考回答**　常变、量大或需溯源的事实用检索，稳定的执行流程和判断规范放 Skill。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

## 205　未经整理的外部文档如何切块？

**AI 参考回答**　识别文档类型，清理页眉噪声，恢复段落与表格结构，再按语义边界和长度分块。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

## 208　如何在向量检索中隔离用户？

**AI 参考回答**　用可信身份构造租户与文档权限过滤条件，在召回阶段执行，并隔离结果缓存。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 209　双层向量检索如何实现？

**AI 参考回答**　先在文档或章节级筛选候选，再在候选范围做片段检索。分别检查两层造成的漏召回。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 210　混合检索应该并行还是串行？

**AI 参考回答**　候选来源独立时并行后融合，后一路依赖前一路过滤或预算紧时串行。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 211　让 LLM 修正文本，如何防止误改原文？

**AI 参考回答**　保留原文与变更差异，锁定数字、名称等关键字段，低置信度修改交人工确认。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 212　BM25 的主要排序信号是什么？

**AI 参考回答**　稀有词匹配权重更高，词频贡献逐渐饱和，并按文档长度调整得分。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-agent-development-intern-first-round-2927060/)

## 217　检索资料与模型已有知识冲突怎么办？

**AI 参考回答**　核对资料时效、适用范围与权威性。优先依据可验证证据，存在争议就说明依据与缺口。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 230　切块过大和过小分别有什么代价？

**AI 参考回答**　大块稀释相关信息、增加上下文开销，小块丢失限定条件，可能需要拼回父段落。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 231　Top-K 结果里混入大量噪声怎么改？

**AI 参考回答**　先排查重复和错误过滤，再按相关度阈值、重排、来源多样性筛选，监控误删证据量。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 232　一份文档多个版本同时有效，怎么检索？

**AI 参考回答**　按稳定文档 ID 关联版本与生效区间，依据查询日期和适用对象选版本，引用注明版本号。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 250　Redis 和 Elasticsearch 都能存向量，怎么选？

**AI 参考回答**　按索引容量、内存成本、关键词融合、过滤能力和运维基础压测，关注尾延迟。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 272　什么查询值得启用图检索？

**AI 参考回答**　涉及多跳关系、上下游依赖或实体路径时使用图遍历，单一事实查询优先走更简单的检索。

[阳光保险 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sunshine-insurance-ai-app-first-round-2928627/)

## 289　精确业务查询为什么有时不经过 RAG？

**AI 参考回答**　订单状态等需强时效的数据直接调用权威接口。非结构化文档问答再使用检索增强。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 290　三路召回怎样把候选缩到最终证据？

**AI 参考回答**　分别召回并过滤权限，按文档 ID 去重融合，截取候选交重排，再按预算保留高质量片段。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 291　怎样处理召回结果集中在同一批近重复文档的问题？

**AI 参考回答**　检查重复入库与向量分布，按来源去重或限制单文档配额，再做多样性重排。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 321　RAG 如何筛选证据来抑制幻觉？

**AI 参考回答**　过滤过期和无权限资料，用重排与置信阈值保留支持段落，要求关键断言可溯源，证据不足就拒答。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 345　RRF 里的平滑常数 k 怎么选？

**AI 参考回答**　较小值更强调头部排名，较大值减弱名次差异。固定候选规模，在开发集上比较不同取值。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 365　文档中的图片如何入库以便后续检索？

**AI 参考回答**　提取图片、位置与上下文，按需求做 OCR、图像描述或视觉嵌入。检索项关联原图和版本。

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/thunisoft-agent-development-second-round-2934596/)

## 445　长上下文模型会取代 RAG 吗？

**AI 参考回答**　长窗口能读更多候选，检索仍负责权限、更新、来源定位与成本控制。两者可以配合。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 475　Agent 在哪一轮触发 RAG 更合理？

**AI 参考回答**　涉及外部事实或现有证据不足时触发。结合当前子目标改写查询，重排后仅回填有效证据。

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)
