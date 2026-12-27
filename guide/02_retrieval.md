# RAG 与知识库 · 62 题

[专题目录](README.md) · [面经来源](sources.md)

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

## 149　不同分块方案如何横向比较？

**AI 参考回答**　固定语料、查询、模型和上下文总预算，对比证据覆盖、回答正确率与检索成本。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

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

## 211　让 LLM 修正文本，如何防止误改原文？

**AI 参考回答**　保留原文与变更差异，锁定数字、名称等关键字段，低置信度修改交人工确认。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 217　检索资料与模型已有知识冲突怎么办？

**AI 参考回答**　核对资料时效、适用范围与权威性。优先依据可验证证据，存在争议就说明依据与缺口。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 230　切块过大和过小分别有什么代价？

**AI 参考回答**　大块稀释相关信息、增加上下文开销，小块丢失限定条件，可能需要拼回父段落。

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

## 321　RAG 如何筛选证据来抑制幻觉？

**AI 参考回答**　过滤过期和无权限资料，用重排与置信阈值保留支持段落，要求关键断言可溯源，证据不足就拒答。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 445　长上下文模型会取代 RAG 吗？

**AI 参考回答**　长窗口能读更多候选，检索仍负责权限、更新、来源定位与成本控制。两者可以配合。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 475　Agent 在哪一轮触发 RAG 更合理？

**AI 参考回答**　涉及外部事实或现有证据不足时触发。结合当前子目标改写查询，重排后仅回填有效证据。

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

## 528　知识库场景为什么用 RAG 而不直接微调？

**AI 参考回答**　事实频繁变化且要求引用时优先检索。若问题是固定行为或输出习惯，再评估微调。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

## 529　表格跨页时如何切分才能保留语义？

**AI 参考回答**　识别重复表头，按行组切分并保留列名、单位和页码，跨页合并前检查表结构一致性。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

## 530　换 Embedding 模型需要重建全部向量吗？

**AI 参考回答**　新旧向量空间不兼容时必须重算，维度相同也不能保证兼容。双索引验证后再切换。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

## 531　没有人工标注集如何估计召回质量？

**AI 参考回答**　汇集多路检索候选并抽样人工判定，以小规模标注集估算。点击和引用只能当弱标签。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

## 532　如何发现引用链接存在但并不支持答案？

**AI 参考回答**　把结论拆成原子断言，逐条核对对应证据片段和版本，分别统计引用覆盖率与支持率。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

## 533　什么条件下知识库问答才算用到了 Agent？

**AI 参考回答**　关键看能否根据反馈选择补检、改写、澄清等动作。固定检索后生成的链路通常就是普通 RAG。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

## 534　并发和文档量同时增长十倍，先压测哪一步？

**AI 参考回答**　分开扩大索引和请求量，观测检索尾延迟、重排队列、模型限额与内存，再做联合压测。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964912869420568576?sourceSSR=post)

## 548　RAG 做成固定流程还是可选工具？

**AI 参考回答**　每次都需要权威依据时强制检索。任务多样且可判断知识缺口时按需调用，同时测漏检率。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

## 549　Embedding、重排和主模型怎样分别选型？

**AI 参考回答**　用证据召回评估编码器，前排相关性评估重排，答案支持度评估主模型，再联合检查成本与延迟。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

## 553　提取知识库关键词时用算法还是大模型？

**AI 参考回答**　固定术语用词典与统计方法，隐含概念可让模型补充，比较检索增益、错误扩写与成本。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/guangzhou-ai-dev-intern-2947308/)

## 568　知识持续增长时怎样避免检索质量下降？

**AI 参考回答**　去重和标记生效版本，分业务域建立固定回归集。扩库前后对照旧问题的噪声与新问题的覆盖率。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

## 700　文档提前做 Embedding 会改变检索准确率吗？

**AI 参考回答**　相同模型、切块和精确搜索下结果应一致。查差异时先对齐向量版本和归一化，再看近似索引误差。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

## 701　简历版式各异，如何按工作经历建库？

**AI 参考回答**　解析版面，按任职区间抽取公司、岗位和项目，保留原文位置。年限用结构化过滤，经验描述做语义召回。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

## 702　模型负责抽取和切块，怎样保证多次处理稳定？

**AI 参考回答**　锁定模型和模板，校验字段、原文偏移与覆盖率，重复跑同批文档比较边界漂移。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

## 716　召回单段后如何补全它所属章节？

**AI 参考回答**　保存章节路径、父节点与段落序号，按预算补标题和相邻段，合并重叠范围。

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 730　哪些知识值得内化到参数，哪些留在检索端？

**AI 参考回答**　高频、稳定且无需逐条溯源的模式可训练。时效强、敏感或要求引用的事实保留外查。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

## 736　本体化和把业务文档写完整再做 RAG 有何差异？

**AI 参考回答**　本体显式描述实体、关系和约束，可执行关系查询。文本检索适合补充说明，但关系需临时解释。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

## 737　哪些业务对象值得优先建本体？

**AI 参考回答**　优先选标识稳定、跨流程复用且关系影响决策的对象，用真实业务动作验证关系方向和基数。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

## 738　怎样避免本体维护变成少数人的瓶颈？

**AI 参考回答**　由领域负责人维护各自定义，用自动抽取生成候选，发布前做冲突检测与版本兼容检查。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

## 745　文档问答项目只允许单文件上传，扩成多文件要改什么？

**AI 参考回答**　增加文档级标识与权限，独立跟踪解析状态，跨文档检索后按来源去重并定位引用。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-agent-dev-first-round-946533354818535424/)

## 747　PDF 识别方案怎么根据文档特点选？

**AI 参考回答**　文本版先测原生提取，扫描件走 OCR，多栏和表格单独测阅读顺序及单元格还原率。

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

## 748　怎样把问答引用精确高亮到 PDF 里的某句话？

**AI 参考回答**　解析时保存句子 ID、页码和坐标框，切块保留映射。回答返回证据 ID，前端按原页坐标绘制。

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

## 773　CSV 进入知识库时怎样避免列错位和含义丢失？

**AI 参考回答**　用支持转义、引号内换行的解析器，校验列数，给每行附表头、行号和来源。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qianwen-ai-app-first-round-942167972557119488/)

## 820　知识库无法清洗且多版本冲突，问答层怎么处理？

**AI 参考回答**　查询时按适用范围、权威性和生效时间过滤，无法消解时并列标出差异和出处。

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 821　用户明确问旧版本时怎样防止查询改写成最新版本？

**AI 参考回答**　先提取版本号和时间作为硬约束，改写只处理其他语义，召回后复核文档适用区间。

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 883　大表格跨越多个 chunk，怎样让单块仍能读懂？

**AI 参考回答**　按行组拆分，重复表头、单位和分组标题，保留原表 ID 与行范围供跨块拼接。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

## 932　研发知识库应该定时还是事件触发更新？

**AI 参考回答**　合并提交、接口发布和工单关闭触发增量索引，定期全量对账，按版本清除删除或过期内容。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

## 943　RecursiveCharacterTextSplitter 处理中文有哪些注意点？

**AI 参考回答**　按分隔符优先级递归拆超长段，再按预算合并。加入中文句号、分号等边界，长度按目标分词器测。

[哔哩哔哩 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bilibili-ai-agent-development-first-round-933730597812334592/)

## 946　1000 个 token 按 400 切块，最后 200 要补齐吗？

**AI 参考回答**　若尾段语义完整可独立保留，依赖前文时按句回补并记录重叠，不必强求每块等长。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)

## 947　Markdown 中的图片和无序列表怎样入库才不拖慢保存？

**AI 参考回答**　列表按层级成组，图片先保存链接和替代文本，后台按内容哈希去重解析，完成后更新索引。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)
