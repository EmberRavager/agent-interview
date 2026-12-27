# 上下文与记忆 · 53 题

[专题目录](README.md) · [面经来源](sources.md)

## 022　对话超过一百轮，怎么限制 token 消耗？

**AI 参考回答**　保留最近交互、当前目标和关键约束。旧历史滚动摘要，工具原文按需取回，每次请求给回答预留预算。

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 024　多轮工具调用时，如何管理不断增长的上下文？

**AI 参考回答**　按调用 ID 关联请求与结果，保留后续步骤依赖的字段。已结束分支压成摘要，原始结果留在外部存储。

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 025　记忆混乱时怎么优化？

**AI 参考回答**　分开当前任务、会话历史和长期偏好，按用户与任务过滤。记录来源和有效期，把冲突记录送去确认。

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 026　历史中有类似对话，怎样决定复用旧方案还是换新方案？

**AI 参考回答**　比较目标、环境版本和约束。条件仍成立才复用，并重新验证关键步骤，当前指令与旧记录冲突时先澄清。

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 027　聊天系统的会话表和消息表分别有哪些字段？

**AI 参考回答**　会话表存所有者、标题和更新时间。消息表存会话 ID、序号、角色、内容及工具关联 ID，按会话与序号建唯一索引。

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 028　新开会话时直接恢复旧会话，可能遇到什么问题？

**AI 参考回答**　旧任务的权限、待执行动作和目标可能污染新会话。新建独立状态，只迁移经确认的历史事实。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 121　挑选进入上下文的信息时看哪些因素？

**AI 参考回答**　先过滤无权访问的内容，再按目标相关性、证据可靠性、时效和 token 成本排序。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 122　如何识别用户当前的 Goal？

**AI 参考回答**　从本轮输入和已确认状态提取目标、约束与完成条件，多种理解会导致不同操作时先澄清。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 123　按时间保留最近对话，早期重要内容怎么办？

**AI 参考回答**　把目标、决策和用户限制独立存储，滑动窗口只淘汰普通消息，按需回读原始证据。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 124　怎么判断一个对话主题是否值得保留？

**AI 参考回答**　看它是否关联当前目标、未完成事项或用户明确强调的限制，不能只按出现次数决定。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 126　短期记忆和长期记忆的边界在哪里？

**AI 参考回答**　短期记忆服务当前线程和任务，长期记忆跨会话复用稳定事实，需要独立的权限和生命周期。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 127　为什么要保存做决策时的记忆？

**AI 参考回答**　保留当时的依据、约束及放弃其他方案的原因，后续可解释旧决定，也能判断新条件是否要求重算。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 139　长期记忆更新应该覆盖旧值还是追加？

**AI 参考回答**　稳定标识的当前值可更新，历史决策保留版本。记录来源与生效时间，冲突时核验再合并。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 140　上下文窗口很大，还有必要筛选记忆吗？

**AI 参考回答**　冗余历史会增加成本与延迟，也可能干扰证据选择。用长任务回归样本验证筛选收益。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 141　工具调用记忆和对话记忆如何分别召回？

**AI 参考回答**　工具记录按任务与调用 ID 精确查询，对话按线程、时间和语义取回。两条路径都先检查权限。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 216　工作记忆与短期对话记忆如何区分？

**AI 参考回答**　工作记忆记录当前子目标、变量与进度，短期历史记录最近交互。两者生命周期不一定一致。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 243　上下文压缩阈值怎样设定？

**AI 参考回答**　从窗口上限扣除输出、工具返回和安全余量，按实际 token 计数触发，并用长任务数据调优。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 244　被摘要掉的旧细节后来又要用，怎么办？

**AI 参考回答**　摘要保留原始消息或文件指针，需要时按任务与时间范围重新检索，恢复相关原文。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 251　Context Engineering 和 Prompt Engineering 区别在哪？

**AI 参考回答**　前者管理每轮进入模型的资料、记忆、工具和预算，后者重点设计指令与示例。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 257　Memory 用文件还是数据库存？

**AI 参考回答**　单人低并发可用文件，多端协作与权限过滤适合数据库，大文本可放对象存储并保存引用。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 265　三级记忆体系比单级存储多解决什么问题？

**AI 参考回答**　近期上下文、阶段摘要与稳定事实各有不同的时效、检索成本和更新频率，分层可减少干扰。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 266　怎样维护中期记忆？

**AI 参考回答**　按任务阶段形成带来源的摘要，设定过期与重建条件。只有反复验证的稳定事实才提升为长期记录。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 267　模型自动标注记忆，怎样验证再入库？

**AI 参考回答**　要求附原文位置，执行格式、权限和冲突检查。高影响事实须用户确认或人工复核。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 268　记忆模块应该单独评测什么？

**AI 参考回答**　测正确记忆召回、过期和跨用户误用、写入精度，以及开启记忆后的任务成功率增量。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 269　调用某条知识后任务成功，可直接提高它的可信度吗？

**AI 参考回答**　任务成功可能来自其他证据。结合引用对应性、来源质量和多次独立验证再调整。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 270　双引擎存储怎样支撑记忆检索？

**AI 参考回答**　结构化库管理权限、版本和事实，向量索引查语义近邻。统一记录 ID 并处理同步延迟。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 280　会话记忆为什么用滑动窗口？

**AI 参考回答**　保留近期指代关系并限制每轮成本。早期重要事实转存到结构化状态，避免滑出即丢失。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 281　无意义对话误写成长记忆，怎样纠错？

**AI 参考回答**　记录来源与置信度，允许用户删除或修正，同步清除索引和缓存，降低同类内容写入概率。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 311　工具输出裁剪时优先保留哪些字段？

**AI 参考回答**　保留影响后续决策的主键、错误码、必要证据及原文位置，删除重复日志和无关展示字段。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 330　多层记忆压缩由模型主动触发还是 Harness 控制？

**AI 参考回答**　运行时按 token 预算强制控制，模型可建议摘要。应结合所用版本说明实际触发路径。

[上海某中厂 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/company-agent-development-2939011/)

## 331　如何理解编码助手的四层压缩设计？

**AI 参考回答**　按实际实现区分原始消息、工具输出裁剪、阶段摘要与外部归档。层数和细节以被问版本为准。

[上海某中厂 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/company-agent-development-2939011/)

## 340　用户偏好为何异步写入，如何防止读到旧值？

**AI 参考回答**　抽取与合并不阻塞对话。当前会话先保存最新值，后台按版本更新，读取时优先采用最新确认记录。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 362　多轮对话如何保持事实一致？

**AI 参考回答**　把已确认事实与来源保存在任务状态里。新消息与旧值冲突时核对意图，明确修正后更新依赖结论。

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-agent-second-round-945724923471761408/)

## 364　RAG 会话记忆与 Agent 会话记忆有什么联系？

**AI 参考回答**　两者都维护用户语境。RAG 偏向补全查询，Agent 还要保存工具状态、待办和已执行动作。

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/thunisoft-agent-development-second-round-2934596/)

## 464　RAG 与长期记忆的区别在哪里？

**AI 参考回答**　RAG 是按问题取证再生成的过程。长期记忆是跨会话保存的事实与经验，可以作为检索数据源。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 526　多个 Agent 并发追加长期记忆，怎样处理冲突？

**AI 参考回答**　为写入携带基准版本和来源，可合并的记录追加，互斥事实保留冲突并发起核验。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 581　多路召回到大量个人记忆，怎样选择当前可用的几条？

**AI 参考回答**　先核对主体与有效期，按当前意图、重要性和新鲜度打分，去重后按预算回填。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-algorithm-second-962343150108811264/)

## 582　个人助手在什么时候写入长期记忆？

**AI 参考回答**　用户明确要求记住或确认稳定偏好时写入。短期例外和未经核实的推断先留在会话。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-algorithm-second-962343150108811264/)

## 583　生成文件后如何让下一轮对话继续引用？

**AI 参考回答**　保存文件 ID、版本、用途和权限，在消息中只写引用和摘要。再次读取前核实授权与版本。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-algorithm-second-962343150108811264/)

## 637　从用户历史里抽取跨会话记忆有哪些步骤？

**AI 参考回答**　识别稳定偏好与事实，附上来源和时间，排除敏感临时输入，去重后依授权保存。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 638　当前请求与历史偏好冲突时该听哪个？

**AI 参考回答**　安全与权限允许时优先执行本轮明确要求，区分一次例外和永久修改，不自动覆盖历史偏好。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 672　对话历史、任务状态和模型本轮输入各自持久化什么？

**AI 参考回答**　历史保存可追溯事件，状态保存恢复所需事实，模型输入按轮装配，可仅留版本和审计摘要。

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-2942408/)

## 717　上下文压缩与 MySQL 中的原始聊天记录是什么关系？

**AI 参考回答**　原消息追加保存，摘要记录覆盖的消息区间。构造提示时读取摘要和增量，必要时按 ID 回查。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/moubandaoti-ai-agent-first-952128712667901952/)

## 734　会话、个人和团队记忆的生命周期怎么区分？

**AI 参考回答**　会话跟任务结束归档，个人偏好按用户维护，团队知识按组织版本发布。读取时分别校验作用域。

[虾皮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shopee-ai-application-tech-2941808/)

## 735　长时记忆怎么选择性遗忘？

**AI 参考回答**　按时效、访问频率和重要性筛选，合并重复记录，清除失效项，保留用户明确固定的信息。

[虾皮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shopee-ai-application-tech-2941808/)

## 752　直接截断、摘要和 MEMORY.md 各会遗漏什么？

**AI 参考回答**　截断丢早期信息，摘要可能抹掉例外，手工维护的文件可能过时。重要约束应有原文指针。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-agent-rag-technical-round-2935640/)

## 757　用户画像和长期记忆有什么区别？

**AI 参考回答**　画像是相对稳定的结构化特征，长期记忆还包含具体事件。画像应能追溯到支撑它的记录。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

## 771　长期记忆为什么会同时引入 Mem0 和 Milvus？

**AI 参考回答**　Mem0 负责提取、更新等记忆操作，Milvus 提供向量索引。若只需简单相似检索，可直接使用向量库。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-application-dev-intern-first-round-945984162802995200/)

## 781　记忆更新时语义匹配错了，怎么避免覆盖另一条事实？

**AI 参考回答**　先匹配主体和属性，再做语义判断。低置信候选并存，保留旧版本供纠错。

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-ai-agent-938917486311825408/)

## 798　百万条长期记忆怎样缩小每次召回的范围？

**AI 参考回答**　先按用户和有效期过滤，再混合检索候选，结合时间、相关性和重要性重排去重。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-application-intern-942482966234648576/)

## 819　陪伴型 Agent 怎样判断何时召回饮食偏好？

**AI 参考回答**　把偏好关联到主体和饮食场景，当前意图涉及点餐或食物推荐时再检索，并检查新禁忌。

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 869　长期记忆中的用户姓名被错误信息污染了怎么办？

**AI 参考回答**　暂停使用可疑值，回查来源并向用户确认。修正主记录后同步失效摘要、向量副本和缓存。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-938914958287306752/)

## 945　摘要压缩任务交给小模型还是大模型？

**AI 参考回答**　用同一批长对话比较约束保留率、事实错误与延迟，固定字段可用小模型，复杂依赖或校验失败时升级。

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)
