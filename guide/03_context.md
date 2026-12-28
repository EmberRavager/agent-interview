# 上下文与记忆 · 53 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 23 题](#easy) → [中等 · 23 题](#medium) → [困难 · 7 题](#hard)

<a name="easy"></a>

## 简单 · 23 题

### 022　对话超过一百轮，怎么限制 token 消耗？

**简单 · AI 参考回答**　**长对话要限制每轮送进模型的 token 总量，不能只限制消息条数。**

一次工具返回的日志就可能比前一百轮对话还长。先为系统约束和回复预留空间，再保留近期完整交互，把早期目标、用户修正和未完成项压成摘要。涉及原始数字或措辞时按消息 ID 回查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 027　聊天系统的会话表和消息表分别有哪些字段？

**简单 · AI 参考回答**　**会话表记录这段对话属于谁，消息表记录每一轮谁说了什么、顺序如何、关联了哪次调用。**

会话可存线程 ID、所属用户、标题和更新时间。消息另存消息 ID、会话 ID、顺序、角色、内容及工具调用关联 ID。建议约束同一会话内序号唯一，便于分页、重复写入识别和断线恢复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

### 028　新开会话时直接恢复旧会话，可能遇到什么问题？

**简单 · AI 参考回答**　**直接恢复旧会话会把上次任务的状态带进新请求，严重时可能误执行旧操作。**

旧线程可能带入过期偏好、未完成的工具调用或已撤销的权限。新任务使用新线程，仅按授权检索必要长期事实。用户明确继续旧任务时，先复核身份、外部状态和待处理动作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 121　挑选进入上下文的信息时看哪些因素？

**简单 · AI 参考回答**　**我的判断标准是，删掉这条信息会不会改变下一步决策或让答案失去依据。**

先保留当前目标、不可违反的条件和必要工具结果，再按相关性、来源可靠性和时效补充证据。重复日志可替换为索引。窗口够大也要测关键证据放在不同位置时，回答是否仍然正确。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 122　如何识别用户当前的 Goal？

**简单 · AI 参考回答**　**先把用户的要求还原成一句能验收的话，明确要交付什么、受哪些约束。**

从用户最近明确的目标、限制和完成条件形成任务状态，区分补充信息、改目标与临时插问。修改目标时保留变更依据。若新旧指令会导致不同操作且无法判断，先向用户确认。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 123　按时间保留最近对话，早期重要内容怎么办？

**简单 · AI 参考回答**　**对话可以按时间淘汰，仍然生效的约束要单独保存。**

窗口滑动前把早期硬约束、关键决策和未办项提取到独立状态，记录对应消息 ID。每轮重新注入仍有效的部分。用户更正时更新当前值，避免旧摘要在下一次压缩后覆盖新决定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 124　怎么判断一个对话主题是否值得保留？

**简单 · AI 参考回答**　**值得保留的是将来能改变回答或行动、且允许保存的信息。**

先判断信息是否得到用户确认、未来是否有复用场景，以及是否允许保存。一次性要求留在当前线程，多次出现且稳定的偏好才进入长期层。敏感事实需额外检查用途、保留期限和删除能力。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 126　短期记忆和长期记忆的边界在哪里？

**简单 · AI 参考回答**　**跨会话是否还需要复用，是区分两类记忆的实用标准。**

短期记忆以线程为边界，保存本次交互和任务进度。长期记忆可以跨线程复用，需绑定用户或团队范围、来源和有效期。区分标准是可复用的范围与目的，存了多久并非唯一依据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 127　为什么要保存做决策时的记忆？

**简单 · AI 参考回答**　**只有保留决策当时看到的依据，才能区分记忆取错、内容过期和模型判断失误。**

保存当时采用的记忆 ID、版本、证据和执行结果，才能复盘错误来自旧资料、检索遗漏还是后续判断。优先保存受控引用与必要快照，限制访问和保留期，避免把整段私人聊天复制进日志。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 140　上下文窗口很大，还有必要筛选记忆吗？

**简单 · AI 参考回答**　**仍然要筛选，窗口装得下也可能读不准，过期记忆还会干扰当前判断。**

有必要。长上下文实验表明，一些模型对中间位置的证据利用较差。加入无关历史还会增加费用和冲突。可对照全文、最近窗口和选择性召回，分别测约束遗漏、回答质量与延迟。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 216　工作记忆与短期对话记忆如何区分？

**简单 · AI 参考回答**　**短期对话记忆保留最近说过什么，工作记忆聚焦此刻做决定需要什么。**

工作记忆是当前决策需要的状态，例如已选商品、缺失参数和下一步。短期对话记忆覆盖这一线程的交流过程。可从多轮消息提炼工作状态，后续调用只带必要字段，发生歧义再回查原话。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[LangGraph · StateGraph 的边、节点与 reducer](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/state.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 244　被摘要掉的旧细节后来又要用，怎么办？

**简单 · AI 参考回答**　**保留摘要到原始消息的索引，需要精确数字或原话时再按权限回查。**

摘要附来源消息区间和产物引用，原文在允许的保留期内单独存储。追问精确要求时按主题和时间定位，再读取相关原文。若原件已删除或无权访问，明确请求补充，不能从摘要推测细节。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 251　Context Engineering 和 Prompt Engineering 区别在哪？

**简单 · AI 参考回答**　**Prompt 工程解决指令怎么写，上下文工程还决定每轮给模型看哪些信息。**

提示词工程关注怎样表达规则、指令和示例。上下文工程还决定给模型看哪些消息、工具、记忆和外部资料，以及何时加载、摘要或移除。可通过固定提示、只改变证据选择来验证效果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

### 257　Memory 用文件还是数据库存？

**简单 · AI 参考回答**　**主要靠人查看和维护时可选文件，需要并发更新、权限隔离或条件查询时优先考虑数据库。**

单用户、低并发且需要人工编辑时，文件便于查看与迁移。多用户并发更新、权限过滤和按条件检索更适合数据库。大产物可以放文件存储，数据库只保存版本、可见范围和引用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 280　会话记忆为什么用滑动窗口？

**简单 · AI 参考回答**　**滑动窗口可以给近期对话设定明确的成本上限，同时保留连续追问所需的语境。**

近期消息通常能保留指代对象与刚刚确认的条件，窗口限制让单次请求成本可控。按完整轮次或 token 裁剪，避免切断工具调用对。更早但仍有效的约束另存，需要时回查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · trim_messages](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/messages/utils.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 311　工具输出裁剪时优先保留哪些字段？

**简单 · AI 参考回答**　**优先保留能判断成败、决定下一步和回查原始结果的字段。**

优先保留调用 ID、状态、下一步依赖的值、错误类型和结果位置。长列表可保留数量与小样本，完整内容按需读取。金额、对象标识和失败标记不能靠截取前几百字符碰运气。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 364　RAG 会话记忆与 Agent 会话记忆有什么联系？

**简单 · AI 参考回答**　**两者都要理解对话上下文，Agent 还需要记住任务执行到了哪一步。**

两者都需要近期对话来理解指代与限制。RAG 通常用它改写查询并选择证据，Agent 还需记录动作、工具结果、执行进度和等待确认的步骤。恢复有副作用的任务前要重新核对外部状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[LangGraph · add_messages 按消息 ID 合并](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/graph/message.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/thunisoft-agent-development-second-round-2934596/)

### 464　RAG 与长期记忆的区别在哪里？

**简单 · AI 参考回答**　**RAG 解决回答时如何找到外部依据，长期记忆解决跨会话保留和复用哪些经历。**

RAG 描述检索外部材料再辅助生成的过程。长期记忆描述哪些经历和偏好可跨会话保留、更新或删除。记忆可以作为检索来源，企业资料是否可见仍取决于文档权限，不能由用户偏好决定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[Milvus 技术实践 · 原始记忆与主题页分层检索](https://milvus.io/zh/blog/agent-memory-dreaming-retrieval.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 582　个人助手在什么时候写入长期记忆？

**简单 · AI 参考回答**　用户明确要求记住或纠正一项偏好时，立即确认并更新。对普通对话可等任务结束后批量提取，经筛选再写入。一次性要求与模型猜测不自动跨会话保存，提供查看和删除入口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[Mem0 · 记忆抽取、整合与检索](https://arxiv.org/html/2504.19413v1)（正文选读）论文讨论从对话抽取事实，再结合已有记录决定如何更新。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-algorithm-second-962343150108811264/)

### 638　当前请求与历史偏好冲突时该听哪个？

**简单 · AI 参考回答**　在权限和安全规则允许时，当前明确要求优先于历史默认偏好。比如平时用中文，这次要求英文就只调整本轮。仅在用户明确长期更改或确认后更新持久记录，避免临时请求污染画像。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 按命名空间和键保存长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 717　上下文压缩与 MySQL 中的原始聊天记录是什么关系？

**简单 · AI 参考回答**　压缩通常作用于下一次模型输入。MySQL 可按保留策略保存原消息，摘要只记录覆盖区间和提取结果。构造请求时拼接摘要与新增消息，避免重复。若框架会删状态中的消息，要先确认原文有独立存档。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[LoCoMo · 多会话对话评测](https://arxiv.org/html/2402.17753v1)（正文选读）LoCoMo 使用长时间跨度的多轮对话，包含事件和时间关系评测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/moubandaoti-ai-agent-first-952128712667901952/)

### 752　直接截断、摘要和 MEMORY.md 各会遗漏什么？

**简单 · AI 参考回答**　截断可能丢掉早期限制，摘要可能抹掉例外和精确数字，长期文件可能保留过时规则。把当前目标单独保存，关键事实带上版本和原文引用，发生矛盾时回查或澄清。

**回答依据 · 2026-12-27**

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
