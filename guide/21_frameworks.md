# Agent 编排与框架 · 31 题

[专题目录](README.md) · [面经来源](sources.md)

## 009　项目为什么选 LangGraph？工作流如何组织？

**AI 参考回答**　将检索、生成和验证建成节点，状态保存证据与进度，条件边负责分支和回退。需要循环和恢复时图结构更清晰。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 125　LangGraph 中怎样实现消息压缩？

**AI 参考回答**　用节点生成摘要写入独立状态字段，再用消息删除机制清理旧记录，保留成对的工具调用与响应。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 128　LangChain、LangGraph、LlamaIndex 各擅长什么？

**AI 参考回答**　LangChain 提供模型与工具集成，LangGraph 组织有状态流程，LlamaIndex 偏数据接入与检索，可组合使用。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 168　LangGraph 的 checkpoint 起什么作用？

**AI 参考回答**　在执行边界保存线程状态和下一步信息，支持暂停、恢复和检查历史。外部写入仍需幂等。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-dev-first-round-2916102/)

## 182　LangGraph 的图执行原理是什么？

**AI 参考回答**　节点读取状态并返回更新，边决定下一批节点，并发写入由归并规则处理，直到没有待执行节点。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-round-2917127/)

## 214　Coze 可视化工作流与原生 Agent 模式有什么差别？

**AI 参考回答**　前者预设节点和分支，后者按任务动态选工具。可预测步骤适合前者，开放探索适合后者。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 242　LangGraph 中 reducer 负责什么？

**AI 参考回答**　定义某个状态字段如何合并旧值和新增更新。多个并发节点写同一字段时需明确合并语义。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 443　LangGraph 的多个子图怎样传递状态？

**AI 参考回答**　共用字段可直接映射，私有状态由包装节点转换输入与输出。明确并发归并和命名空间。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 444　为什么把三个阶段拆成子图而非一条 Pipeline？

**AI 参考回答**　需要独立循环、局部状态或复用时拆图便于测试与恢复。纯顺序步骤保留流水线更简单。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 519　Planner、Executor、Critic 互相等待怎么办？

**AI 参考回答**　由调度器维护等待关系，检测环路并收回超时任务。共享状态只通过明确的迁移规则提交。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 520　切换编排策略怎样防止消费旧事件或重复执行？

**AI 参考回答**　给计划分配递增版本，丢弃过期事件，跨计划复用业务幂等键，并设置切换冷却期。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 535　长流程如何确保每一步都能按预期推进？

**AI 参考回答**　为每步定义前置条件、输出契约和验收信号，缺失关键证据时禁止推进，保留可恢复位置。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

## 536　Reflection 与 ReAct 分别解决什么问题？

**AI 参考回答**　前者对已有结果做评价和修订，后者根据外部观察选择动作。结果可验证时反思更有效。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

## 537　模型已经很强，为什么仍需要 Harness？

**AI 参考回答**　模型无法自行保证权限、执行环境和验收结果。把这些放进运行时才能稳定验证同类任务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

## 564　实时多模态交互该用状态图还是轻量流式编排？

**AI 参考回答**　连续音视频走低延迟流式通道，需要跨轮决策、暂停与恢复的环节交给状态图，避免逐帧持久化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

## 584　Eino 框架提供哪些编排能力？

**AI 参考回答**　提供模型、工具、检索器等组件抽象，通过链或图组织调用，可在执行阶段接入回调和流式处理。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-ai-fullstack-first-2949892/)

## 708　除 Go 生态外，为什么考虑 Eino？

**AI 参考回答**　用具体需求说明组件接口、图编排、流式传递和回调能省掉哪些胶水代码，再交代调试成本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 709　Eino 的 ADK 和 Graph 如何选？

**AI 参考回答**　ADK 封装智能体循环和协作，Graph 显式定义节点与边。流程明确时用图，需要动态行动时用 ADK。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 719　Cordis 插件卸载后如何恢复其注册前的状态？

**AI 参考回答**　把监听器、定时器和服务注册绑定到插件作用域，销毁时执行清理函数，检查重复加载是否泄漏。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

## 750　什么情况下 LangGraph 会增加开发成本？

**AI 参考回答**　简单线性调用也要维护状态和节点契约。图变大后还需处理状态迁移、分支覆盖与检查点兼容。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

## 751　Deep Agents、Pi SDK 和 LangGraph 分别适合什么需求？

**AI 参考回答**　需要现成规划和文件工具可看 Deep Agents，嵌入可定制编码循环可看 Pi，显式控制分支和恢复可选 LangGraph。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[通联数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tonglian-data-llm-app-2942873/)

## 761　LangGraph 怎样限制循环节点不断扩展任务？

**AI 参考回答**　在状态中记录预算和已处理项，用条件边检查进度并转到结束节点，设置递归上限兜底。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

## 792　AgentScope 中如何让智能体具备外部能力？

**AI 参考回答**　配置模型、消息格式和记忆，把可调用函数注册到 Toolkit 并传给智能体，运行时负责执行和回填。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

## 894　动态工作流如何在运行时增加节点？

**AI 参考回答**　让规划器输出受限的步骤描述，校验依赖、工具权限和预算后编译成执行图，按阶段保存版本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 895　上千种业务能共享同一个 Agent 流程吗？

**AI 参考回答**　抽取鉴权、编排、重试和观测等公共部分，业务差异放在能力注册、策略和验收条件中。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 911　Java 网页生成服务为什么考虑 LangGraph4j？

**AI 参考回答**　可在 JVM 内表达生成、校验、修复分支并复用 Java 服务，需验证持久化和模型适配是否满足需求。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 935　多个 Skill 串联时怎样设置每一步的放行标准？

**AI 参考回答**　给每步定义输出模式、业务不变量和验收样例，失败只回到责任步骤，过关的结果按版本复用。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

## 944　LangChain 的 LCEL 相比手工串接 Chain 改善了什么？

**AI 参考回答**　用 Runnable 接口组合串行和并行步骤，共享调用、批处理与异步接口。流式效果仍取决于各组件。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[哔哩哔哩 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bilibili-ai-agent-development-first-round-933730597812334592/)

## 953　从链式调用改为图编排，节点接口应该怎样抽象？

**AI 参考回答**　节点声明所需状态、运行依赖和输出增量，条件边负责流转，运行时统一处理取消、重试与追踪。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hundsun-ai-app-2916725/)

## 975　所有图节点共享全局状态会引入什么额外成本？

**AI 参考回答**　节点间隐式耦合增加，并行更新可能冲突，快照也会变大。限制字段可见范围并声明合并规则。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hundsun-ai-app-2916725/)

## 998　Deep Agents 为什么要把模型适配与执行框架解耦？

**AI 参考回答**　规划、文件管理和子任务调度可以复用。适配层统一消息与工具接口，并显式处理不同模型的能力差异。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[杭州微链 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/weilian-ai-application-development-2915481/)
