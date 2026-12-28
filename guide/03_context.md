# 上下文与记忆 · 53 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 23 题](#easy) → [中等 · 23 题](#medium) → [困难 · 7 题](#hard)

<a name="easy"></a>

## 简单 · 23 题

### 022　对话超过一百轮，怎么限制 token 消耗？

**简单 · AI 参考回答**　**我会按每次请求的 token 预算组织上下文，再用整个会话的累计用量控制总成本。**

比如窗口有 32k，预留 4k 给回答，系统指令和工具定义占 6k，历史、当前问题与检索结果加起来最多可用 22k。一次工具调用返回的大日志就可能用完这部分空间。

我会保留当前目标、用户修正和最近完整的调用记录，早期内容用带原文引用的摘要，日志按需取片段。每轮再记录输入、输出和摘要成本，避免为了节省历史开销反而频繁重写摘要。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 027　聊天系统的会话表和消息表分别有哪些字段？

**简单 · AI 参考回答**　**会话表记录一段对话属于谁、当前处于什么状态，消息表记录其中每一次输入、输出和工具交互。**

会话表通常有会话 ID、租户和用户 ID、标题、状态、创建及更新时间。消息表用会话 ID 关联，另存消息 ID、会话内序号、角色、内容和时间。工具请求与结果还要通过调用 ID 配对。

例如断线后客户端从第 42 条继续拉取，可以按会话 ID 和序号翻页。序号唯一能保证顺序不冲突，防止同一请求重发产生两条消息，还需要稳定的客户端请求标识和去重约束。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

### 028　新开会话时直接恢复旧会话，可能遇到什么问题？

**简单 · AI 参考回答**　**新会话默认应有独立的任务状态，否则上次的临时指令、权限和未完成动作都可能被误当成当前意图。**

比如上一段对话停在“是否确认取消订单”，新对话里用户只说“好的”。直接恢复旧线程，系统就可能把一句普通回应错误地解释成取消授权。

我会让新线程只读取允许跨会话复用的偏好。用户明确要继续旧任务时，再定位原任务，复核身份、订单状态和待确认动作，确认仍然有效后才继续。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 121　挑选进入上下文的信息时看哪些因素？

**简单 · AI 参考回答**　**我挑选上下文时先保留会改变本轮结论或行动的信息，再考虑它是否可靠、是否仍然有效，以及要占多少空间。**

比如判断能否退货，商品类别、签收时间、拆封状态和适用政策比十轮催促更重要。用户刚刚更正了签收日期，就应让新值进入当前状态，旧值留作回查。

我会先检查访问权限，再按证据价值分配预算。遇到两份有效材料互相矛盾，不能为了省 token 只留更相似的一份，要保留分歧并指出还缺什么条件。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 122　如何识别用户当前的 Goal？

**简单 · AI 参考回答**　**识别当前目标，要同时确定用户要的交付物、必须遵守的限制，以及什么结果才算完成。**

比如用户先说“筛十位候选人，先别联系”，随后问“这三个人报价多少”。这句话可能只是补查报价，不能据此把人数改成三位，更不能推断用户同意发消息。

我会把目标、约束和当前子问题分开维护。用户明确说“改成只保留这三位”才更新数量。如果两种解释会造成不同的外部操作，就在操作前问清楚。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 123　按时间保留最近对话，早期重要内容怎么办？

**简单 · AI 参考回答**　**最近消息可以随窗口滑动，仍然生效的硬约束和未完成事项要单独维护。**

比如第一轮用户说“只生成草稿，不要发送”，几十轮之后又说“就用第二版”。如果只保留最近几轮，系统可能漏掉最初的限制。我会把允许动作、当前版本和待确认事项连同来源消息 ID 存入任务状态。

每轮只带入仍有效的状态。用户后来明确改了限制时，给新决定记录版本，避免后台生成的旧摘要晚到一步，又把新决定覆盖掉。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 124　怎么判断一个对话主题是否值得保留？

**简单 · AI 参考回答**　**一个主题值得长期保留，前提是它将来能改善决策、信息足够可靠，而且用户允许它跨会话使用。**

“这封邮件用英文”只约束当前任务。“以后给海外客户的邮件默认用英文”才表达了稳定偏好。保存时要连同“海外客户”这个范围一起记，否则下一次写内部通知也会误用。

我会优先保留可复用的最小信息。重复出现的话题也可能只是短期项目，不能凭频率推断用户授权，更没必要连同客户名单或整段聊天一起保存。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 126　短期记忆和长期记忆的边界在哪里？

**简单 · AI 参考回答**　**短期记忆服务于当前会话或任务，长期记忆允许在规定范围内跨任务复用，关键区别是用途和作用范围。**

比如一份报价单改了三个星期，当前选中的版本、待核对的数字仍然只属于这项任务。用户刚刚确认“以后报价默认用人民币”，这条偏好却可以从下一次会话开始生效。

两类记忆都可以存进数据库。判断一条记录能不能带到新会话，要检查所属用户、适用场景和有效期，不能只看它存了几天。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 127　为什么要保存做决策时的记忆？

**简单 · AI 参考回答**　**保存决策时实际用到的记忆，是为了在信息更新后仍能解释当时为什么做出那个选择。**

例如助手按旧退货地址生成了寄件单。事后只看最新地址，无法判断是当时还没更新、检索拿到了旧版，还是模型拿到新版却填错。要对照决策时间、实际选中的记录版本和最终提交的地址。

我会优先记录受控引用、版本和动作回执。原记录会被覆盖时，才在授权范围内保留必要快照，并设置访问和删除规则，避免把整段私人聊天写进日志。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 140　上下文窗口很大，还有必要筛选记忆吗？

**简单 · AI 参考回答**　**仍然要筛选，因为无关内容和证据位置都可能影响模型能否正确使用关键信息。**

比如用户先说预算一万元，后来改成六千元。把两百轮历史原样送进去，两个数字都会出现。把六千元标成当前约束，并保留更正消息的引用，更容易核对最终方案有没有超支。

我会对照全文、最近窗口和选择性召回三种方案，改变关键证据的位置，比较约束遗漏率、费用和延迟。需要逐段对照的任务仍可保留全文。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 216　工作记忆与短期对话记忆如何区分？

**简单 · AI 参考回答**　**短期对话记忆保留这段会话说过什么，工作记忆是为了做下一步决定而整理出的当前状态。**

例如用户先选了 A，随后说“换成 B，数量不变”。对话历史保留两次选择，工作记忆则应明确当前商品是 B、数量沿用原值、价格需要重查。下一步报价时不能再用 A 的价格。

工作记忆可以从会话和工具结果中提取，未必需要另一套存储。若“数量不变”可能指多个商品，就回查原话，仍有歧义再追问。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 244　被摘要掉的旧细节后来又要用，怎么办？

**简单 · AI 参考回答**　**摘要要保留回到原始证据的路径，后来需要精确细节时就按引用取回原文。**

例如摘要只写了“用户同意延期”，后来要确认延到哪一天。可以按摘要记录的消息区间定位原始承诺，再检索后续有没有改期，避免把早期草案当成最终决定。

如果原文已经删除、过了保留期或当前无权读取，就只能说明现有证据能确认延期，不能确定日期。此时应请用户补充，不能让模型从摘要里猜一个日期。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 251　Context Engineering 和 Prompt Engineering 区别在哪？

**简单 · AI 参考回答**　**提示词工程解决怎样把要求讲清楚，上下文工程还要决定这一轮模型能看到什么、何时看到，以及哪些信息应该退出。**

比如客服把退货期限答错了。如果有效条款已经在输入里，模型却忽略了例外，可以调整指令和示例。若输入里只有旧版条款，就要先改版本过滤和证据选择，反复强调“请准确回答”也补不回缺失的事实。

排查时先固定模型和提示词，换成已核验的证据重测。再固定证据改变提示词，才能分清改进主要来自哪里。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

### 257　Memory 用文件还是数据库存？

**简单 · AI 参考回答**　**单人维护、经常手改的少量记忆适合文件，多人并发更新和按权限查询更适合数据库。**

个人编码助手可以把项目约定写进版本库里的 Markdown，修改前后容易比较。团队助手若同时有两个任务更新同一客户的偏好，直接覆盖文件可能丢掉一次修改，数据库更便于做版本检查和事务更新。

两种方式可以组合。大附件放对象存储，数据库保存归属、版本、权限和引用。切到数据库后仍要设计冲突处理，不能指望存储引擎自动判断哪条偏好有效。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 280　会话记忆为什么用滑动窗口？

**简单 · AI 参考回答**　**滑动窗口用有限的上下文保留最近交互，既能理解连续追问，也能避免每一轮都重发全部历史。**

比如用户刚看完三个选项，接着说“第二个再便宜点”。保留最近那份列表就能确定对象。但若上一轮工具返回了上万行日志，即使只保留两轮也可能超出预算。

我会按 token 预算从近到远保留完整交互，工具请求和对应结果一起处理。长期有效的限制单独维护，窗口外的精确细节按引用读取。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 311　工具输出裁剪时优先保留哪些字段？

**简单 · AI 参考回答**　**裁剪工具输出时，要优先保住判断成败、决定下一步和回查原始结果所需的字段。**

比如批量更新 100 个商品，接口请求成功，但其中 3 个商品更新失败。模型需要看到调用 ID、成功和失败数量、失败商品 ID、原因及是否可重试。只截取开头几条成功记录，就可能误报全部完成。

长列表可以只传样本和完整结果引用，但要标明是否截断、是否还有下一页。涉及写入时先核对每个对象的状态，只对确认失败且可重试的商品补发请求。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 364　RAG 会话记忆与 Agent 会话记忆有什么联系？

**简单 · AI 参考回答**　**RAG 和 Agent 都靠会话记忆理解用户在指什么，Agent 还要靠它判断哪些动作做过、哪些仍在等待。**

用户问完订单 A 的退货政策，再问“那它还来得及吗”。问答系统要把“它”解析为订单 A，结合签收时间去查适用条款。如果用户接着说“帮我申请”，执行系统还要记录确认状态、申请编号和工具回执。

断线后再问“办好了吗”，仅凭历史对话里一句“正在提交”无法判断。要拿申请编号到业务系统查实际状态。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/thunisoft-agent-development-second-round-2934596/)

### 464　RAG 与长期记忆的区别在哪里？

**简单 · AI 参考回答**　**RAG 是检索资料来辅助生成答案的方法，长期记忆是让信息能跨会话保留、更新和复用的机制。**

新用户第一次问产品保修期，系统查手册后回答，已经用到了 RAG，却不需要任何个人历史。反过来，新会话直接加载用户明确保存的默认语言，也能用到长期记忆，无需做语义搜索。

两者可以结合，例如按当前问题检索过去确认过的项目决策。记忆是否仍有效、属于哪个用户、能否删除，仍要由记忆管理机制负责。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 582　个人助手在什么时候写入长期记忆？

**简单 · AI 参考回答**　**用户明确要求长期记住或纠正的信息，应在确认范围后及时写入，临时要求则留在当前任务。**

“这次报告别用表格”只对本次生效。“以后周报默认用列表”才适合保存为周报偏好。写入前先查同一范围内有没有旧规则，更新成功后再告诉用户已经记住。

不影响当前任务的候选信息可以稍后整理。后台任务写回前要核对版本，避免用户刚刚纠正或删除的偏好又被旧对话恢复。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-algorithm-second-962343150108811264/)

### 638　当前请求与历史偏好冲突时该听哪个？

**简单 · AI 参考回答**　**在权限和安全约束允许的范围内，当前明确要求优先于历史默认偏好，是否长期修改要另看用户表达的范围。**

用户平时要求中文回复，今天说“给这位客户写英文邮件”。邮件就用英文，后续普通对话继续用中文。如果用户说“以后给这位客户都用英文”，才更新这位客户对应的默认设置。

遇到“以后都这样”但范围不清时，先确认是仅限这位客户还是所有客户。临时例外不应悄悄改成全局规则。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 717　上下文压缩与 MySQL 中的原始聊天记录是什么关系？

**简单 · AI 参考回答**　**上下文压缩改变的是下一轮发给模型的内容，MySQL 里原消息是否保留，取决于存档和删除策略。**

假设数据库里有 100 条消息，把前 80 条压成摘要，记录会话 ID 和覆盖到的消息序号。下一轮只拼接摘要与第 81 条以后的消息，既能节省输入，也不会把同一段历史重复发送。

要确认框架删的是运行状态还是唯一一份原文。若第 35 条后来被更正或删除，相关摘要也要失效或重建，否则模型仍可能读到已经撤销的内容。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/moubandaoti-ai-agent-first-952128712667901952/)

### 752　直接截断、摘要和 MEMORY.md 各会遗漏什么？

**简单 · AI 参考回答**　**直接截断容易丢掉早期约束，摘要容易抹掉数字和例外，长期维护的 MEMORY.md 则容易保留已经过期的规则。**

例如用户早期说“周报只发内部员工，但不发给海外组”，后来又明确要求加上海外组。截断可能把原限制整段丢掉，摘要可能只剩“内部发送”，旧文件则可能把已经取消的例外带进新任务。

我会把当前收件范围单独保存并关联最新确认记录。真正发送前还要核对当次授权与具体名单，不能靠一份摘要或长期笔记决定谁能收到。

**回答依据 · 2026-12-28**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-agent-rag-technical-round-2935640/)

### 757　用户画像和长期记忆有什么区别？

**简单 · AI 参考回答**　用户画像是从多次记录中整理出的相对稳定特征，长期记忆还包括具体事件和情境。一次选择不能直接推断永久偏好。画像字段最好附依据和更新时间，来源被纠正后能重新计算。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Generative Agents · 记忆、反思与规划](https://arxiv.org/html/2304.03442v1)（正文选读）论文用相关性、时近性与重要性组织记忆，具体权重需要按任务验证。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

<a name="medium"></a>

## 中等 · 23 题

### 024　多轮工具调用时，如何管理不断增长的上下文？

**中等 · AI 参考回答**　先限制工具返回量，大结果存文件或对象存储，消息只带摘要和引用。历史压缩时保留工具请求与响应的配对关系。对已完成步骤只留结果、关键参数与证据位置，失败原因保留到问题解决。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

### 025　记忆混乱时怎么优化？

**中等 · AI 参考回答**　先区分写错、检索错和更新滞后。抽查记忆的用户、来源、时间和有效状态，再看召回排名及最终注入内容。对同一属性的新旧值明确替代关系，用跨会话更正与同名用户样本做回归。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

### 026　历史中有类似对话，怎样决定复用旧方案还是换新方案？

**中等 · AI 参考回答**　把历史方案当候选，先对照目标、环境、版本与执行权限。若前提一致且之前有成功证据，可复用步骤并重新检查关键状态。若用户约束变化或历史方案曾失败，只保留相关经验，重新规划。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Generative Agents · 记忆、反思与规划](https://arxiv.org/html/2304.03442v1)（正文选读）论文用相关性、时近性与重要性组织记忆，具体权重需要按任务验证。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

### 139　长期记忆更新应该覆盖旧值还是追加？

**中等 · AI 参考回答**　当前偏好可以更新为新值，历史事件应按发生时间追加。对需要追溯的变更，可在授权范围内记录来源、旧值与生效时间。用户明确要求删除时按删除策略处理，不能靠历史表继续复用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 141　工具调用记忆和对话记忆如何分别召回？

**中等 · AI 参考回答**　工具记录优先按任务 ID、调用 ID 和资源版本查回执，对话按用户、主题和时间检索。二者通过消息或任务引用关联。遇到是否执行成功的问题，查询真实工具状态，不能只依赖对话摘要。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 243　上下文压缩阈值怎样设定？

**中等 · AI 参考回答**　先从上下文上限扣掉预计回复、下一次工具结果和安全余量，剩余部分触发压缩。使用目标模型的分词器或接口统计，按真实对话回放比较压缩频率、首字延迟和关键信息丢失率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 265　三级记忆体系比单级存储多解决什么问题？

**中等 · AI 参考回答**　分层可把近期原话、阶段摘要和跨会话事实分别管理，兼顾精确恢复、长任务连续性和复用。代价是维护多份状态和失效逻辑。用长任务恢复、跨会话纠错和成本对照判断是否值得多加一层。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 266　怎样维护中期记忆？

**中等 · AI 参考回答**　以里程碑或一次子任务结束作为摘要边界，记录决定、未决项、证据引用和覆盖的消息范围。后续只合并新增变化。长期任务定期用原始记录抽查，减少反复摘要造成的语义漂移。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 267　模型自动标注记忆，怎样验证再入库？

**中等 · AI 参考回答**　把模型抽取结果先作为候选，核对主体、属性、原句、时间和可见范围。过滤假设、转述和临时要求，遇到与既有事实冲突时保留来源并请求确认。用误写率和漏写率评估抽取规则。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 268　记忆模块应该单独评测什么？

**中等 · AI 参考回答**　可按 LongMemEval 的信息抽取、跨会话推理、时间推理、知识更新和拒答五类出题。分开统计写入正确率、有效记忆召回、过期值误用、最终回答和跨用户泄漏，再看读取延迟与费用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 281　无意义对话误写成长记忆，怎样纠错？

**中等 · AI 参考回答**　先停止召回错误条目，回查触发写入的原句，判断是临时指令、假设还是主体识别错误。同步修正派生摘要、索引和缓存。把该对话加入反例集，验证以后既不误写也不误召。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 330　多层记忆压缩由模型主动触发还是 Harness 控制？

**中等 · AI 参考回答**　两者可以配合。模型在阶段结束时主动整理任务笔记，运行时按剩余 token 和预留空间强制检查。摘要失败时先缩短工具预览，保持关键约束和调用配对，避免模型来不及主动压缩。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[上海某中厂 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/company-agent-development-2939011/)

### 331　如何理解编码助手的四层压缩设计？

**中等 · AI 参考回答**　先说明所指产品和版本。可按四种动作解释一种设计，保留近期原话、裁剪工具输出、压缩完成阶段、归档并按需取回原件。不同实现会组合这些动作，不能据此认定某个闭源产品恰好有四层。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[上海某中厂 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/company-agent-development-2939011/)

### 362　多轮对话如何保持事实一致？

**中等 · AI 参考回答**　将已确认事实与模型推测分开，按主体和属性记录当前值及其来源。用户更正后标记旧值失效，重新构建本轮上下文。对时间敏感的问题，先区分问的是当下还是过去某时刻。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-agent-second-round-945724923471761408/)

### 581　多路召回到大量个人记忆，怎样选择当前可用的几条？

**中等 · AI 参考回答**　先过滤用户范围、过期值和已撤销条目，再按当前目标混合检索。候选按相关性、时效和来源质量排序，合并重复事实，按预算选择少量互补内容。相似度很高但主体错误的记录要排除。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-algorithm-second-962343150108811264/)

### 583　生成文件后如何让下一轮对话继续引用？

**中等 · AI 参考回答**　把文件保存为带版本的产物，在任务状态中记录稳定 ID、用途、位置与生成步骤。下一轮按引用和权限取回必要片段。临时链接过期时重新生成访问地址，文件不存在时提示用户。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-algorithm-second-962343150108811264/)

### 637　从用户历史里抽取跨会话记忆有哪些步骤？

**中等 · AI 参考回答**　按会话归属收集新增消息，识别用户明确陈述的候选事实，附来源与适用时间。查找已有同类记录再决定新增、修订或忽略。写入后用另一会话测试能否召回，也要测试无关会话不会命中。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 672　对话历史、任务状态和模型本轮输入各自持久化什么？

**中等 · AI 参考回答**　消息历史用于还原交流，任务状态保存进度、依赖、回执与待办。本轮模型输入由规则、最近消息和相关证据临时拼装。审计可记录模板版本与引用，按需要留快照，避免重复保存敏感内容。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-2942408/)

### 734　会话、个人和团队记忆的生命周期怎么区分？

**中等 · AI 参考回答**　会话状态按线程管理，任务结束后按策略到期。个人偏好绑定用户，可跨线程更新。团队知识按组织、角色和发布版本生效。读取时分别检查权限，用户退出团队后要让派生缓存一并失效。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[虾皮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shopee-ai-application-tech-2941808/)

### 771　长期记忆为什么会同时引入 Mem0 和 Milvus？

**中等 · AI 参考回答**　Mem0 负责组织记忆的抽取、更新和搜索，Milvus 适配器负责向量写入、过滤检索与删除。检查部署版本支持的字段和过滤能力。若只需要按相似度查询已有记录，直接使用向量库更简单。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · MilvusDB 适配器和条件检索](https://github.com/mem0ai/mem0/blob/main/mem0/vector_stores/milvus.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-application-dev-intern-first-round-945984162802995200/)

### 819　陪伴型 Agent 怎样判断何时召回饮食偏好？

**中等 · AI 参考回答**　先识别当前是否在选餐、采购或讨论饮食，再按用户和相关主题检索。区分长期偏好、临时要求与明确禁忌。比如喜欢苹果只在相关情境下使用，不需要在每次闲聊里主动提起。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Generative Agents · 记忆、反思与规划](https://arxiv.org/html/2304.03442v1)（正文选读）论文用相关性、时近性与重要性组织记忆，具体权重需要按任务验证。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

### 869　长期记忆中的用户姓名被错误信息污染了怎么办？

**中等 · AI 参考回答**　暂停使用可疑称呼，查明记录来自本人陈述、引用他人还是模型猜测。请用户确认后更新主记录并取消旧值的召回，检查摘要与缓存。用同名联系人、代称和换会话场景复测。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-938914958287306752/)

### 945　摘要压缩任务交给小模型还是大模型？

**中等 · AI 参考回答**　构造含数字、例外和多次更正的长对话，对同一输入比较两种摘要模型的事实保留、费用和延迟。简单模板可先试小模型，关键字段校验失败时升级。路由研究提供思路，具体阈值要靠本业务回放确定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

<a name="hard"></a>

## 困难 · 7 题

### 269　调用某条知识后任务成功，可直接提高它的可信度吗？

**困难 · AI 参考回答**　任务成功只能说明整条链路完成了。固定模型、问题和其他上下文，对比带入与移除这条记忆的多次结果，核对它是否被使用且本身真实。把使用频率、任务贡献与事实可信度分开记录。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 270　双引擎存储怎样支撑记忆检索？

**困难 · AI 参考回答**　结构化存储维护主体、事实、版本和访问范围，向量索引负责从语义相近的记录中找候选。用统一记忆 ID 关联，回表检查最新版本与权限。写入延迟期间优先读取刚确认的本地状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · MilvusDB 适配器和条件检索](https://github.com/mem0ai/mem0/blob/main/mem0/vector_stores/milvus.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 340　用户偏好为何异步写入，如何防止读到旧值？

**困难 · AI 参考回答**　记忆抽取和归并可能需要额外推理，放后台可缩短回复等待。当前会话先保存用户刚确认的值，后台任务带消息序号和版本。若旧任务晚到，拒绝覆盖更新的事实，并监测积压时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 526　多个 Agent 并发追加长期记忆，怎样处理冲突？

**困难 · AI 参考回答**　事件按唯一 ID 幂等追加。同一属性的并发更新用版本检查或事务串行化，失败方重新读取并合并。若两条事实互相矛盾，依据来源与生效时间处理，无法确定时暂不更新当前值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 735　长时记忆怎么选择性遗忘？

**困难 · AI 参考回答**　区分过期、被替代和用户要求删除。过期信息退出当前检索，被替代的事实只用于授权的历史查询。删除请求需传播到向量、缓存和派生摘要。用过期误召和有效信息漏召共同评估。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[虾皮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shopee-ai-application-tech-2941808/)

### 781　记忆更新时语义匹配错了，怎么避免覆盖另一条事实？

**困难 · AI 参考回答**　相似度用于提出候选，覆盖前还要核对用户、实体、属性与时间。低置信时暂存候选或询问。若已经误覆盖，通过授权历史找回旧值，重建相关索引，并将这对易混记录加入回归集。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-ai-agent-938917486311825408/)

### 798　百万条长期记忆怎样缩小每次召回的范围？

**困难 · AI 参考回答**　从租户、用户、记忆类型和有效时间限制候选范围，再在对应分区做近邻或关键词召回。回表核对版本、去重并控制注入条数。按用户数据量分桶压测，单独测试高频用户的尾延迟。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · MilvusDB 适配器和条件检索](https://github.com/mem0ai/mem0/blob/main/mem0/vector_stores/milvus.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-application-intern-942482966234648576/)
