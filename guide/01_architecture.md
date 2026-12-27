# Agent 架构与推理 · 36 题

[专题目录](README.md) · [面经来源](sources.md)

## 001　风控归因为什么拆成三级 Agent？单层做不到吗？

**AI 参考回答**　先解释归因要协调哪些独立证据。只有编排、领域分析和复核各有清晰职责，且对照实验显示收益时才保留三级，否则合并。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

## 002　Agent 和一次普通的大模型调用有什么区别？

**AI 参考回答**　一次调用只负责生成结果。Agent 围绕目标维护状态，根据工具反馈决定下一步，直到完成或触发停止条件。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 003　ReAct 的三个环节在代码里分别传什么？

**AI 参考回答**　模型接收目标和历史观察，输出下一步动作及参数。运行时执行后将结果或错误绑定到调用 ID，作为下一轮观察，无需保存模型私有推理。

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 004　ReAct 和先规划再执行各适合什么任务？

**AI 参考回答**　信息逐步揭晓时边观察边行动。依赖清晰、步骤可检查时先列计划，执行中遇到新约束再局部调整。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 005　Planner、Executor 和 Checker 在循环里怎样分工？

**AI 参考回答**　规划器拆目标和验收条件，执行器调用工具，检查器用证据判定完成、修正或重规划。运行时统一限制预算。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 006　上一轮执行结果怎样传给下一轮？

**AI 参考回答**　把工具返回值关联到对应调用，写入消息历史和任务状态。下一轮按相关性取回结果，过长的内容保留摘要与引用。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 007　Agent 怎么判断分析已经结束？

**AI 参考回答**　业务完成要有可验证的证据，分析类任务要逐项检查结论是否覆盖目标、有无关键缺口。预算耗尽时明确标为部分完成。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 008　Agent 在几条路径之间来回震荡，怎么处理？

**AI 参考回答**　比较每轮状态、动作和新增证据。若反复回到同一状态且没有进展，就切换策略或向用户澄清，达到预算上限后停止。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 009　项目为什么选 LangGraph？工作流如何组织？

**AI 参考回答**　将检索、生成和验证建成节点，状态保存证据与进度，条件边负责分支和回退。需要循环和恢复时图结构更清晰。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 010　LLM Runtime 与 Tool Runtime 各负责哪部分？

**AI 参考回答**　前者处理模型请求、路由、流式输出和用量。后者负责参数校验、鉴权、实际执行和异常处理，两者通过调用 ID 关联。

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 128　LangChain、LangGraph、LlamaIndex 各擅长什么？

**AI 参考回答**　LangChain 提供模型与工具集成，LangGraph 组织有状态流程，LlamaIndex 偏数据接入与检索，可组合使用。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 129　工作流和 Agent 循环怎么分工？

**AI 参考回答**　规则明确的校验、审批、落库写成固定流程，需要根据环境反馈选择行动的部分交给模型。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 132　一个请求跨两种场景，怎样选择串行还是并行？

**AI 参考回答**　识别各自输入与副作用。不存在数据依赖或写冲突才并行，否则先完成上游任务。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 133　Agent 路由选错了如何挽回？

**AI 参考回答**　让执行节点报告缺少的前提，带上失败原因回到路由层，限制重路由次数，必要时请用户确认。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 168　LangGraph 的 checkpoint 起什么作用？

**AI 参考回答**　在执行边界保存线程状态和下一步信息，支持暂停、恢复和检查历史。外部写入仍需幂等。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-dev-first-round-2916102/)

## 182　LangGraph 的图执行原理是什么？

**AI 参考回答**　节点读取状态并返回更新，边决定下一批节点，并发写入由归并规则处理，直到没有待执行节点。

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-round-2917127/)

## 203　为什么在 Plan 与 Execute 后再加 Replan？

**AI 参考回答**　新证据可能让原计划失效。重规划只调整剩余步骤，复用已验证结果并设置重规划上限。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

## 214　Coze 可视化工作流与原生 Agent 模式有什么差别？

**AI 参考回答**　前者预设节点和分支，后者按任务动态选工具。可预测步骤适合前者，开放探索适合后者。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 215　Agentic Loop 中感知、规划、行动和记忆怎样连接？

**AI 参考回答**　感知更新环境信息，规划选下一步，行动产生观察，记忆保存影响下一轮的事实。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 241　为什么要自研 Runtime 而不直接用框架？

**AI 参考回答**　先列出框架在恢复、权限、性能上的实际缺口。只有收益能覆盖适配与维护成本才自研。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 242　LangGraph 中 reducer 负责什么？

**AI 参考回答**　定义某个状态字段如何合并旧值和新增更新。多个并发节点写同一字段时需明确合并语义。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 261　运行治理和编排引擎分别管什么？

**AI 参考回答**　编排决定步骤顺序、依赖和分支，治理统一执行权限、配额、审计和异常策略。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 262　Workflow 与 LoopFlow 有什么差异？

**AI 参考回答**　先约定术语。固定工作流按预定义边推进，循环流程依据上次观察动态决定是否继续。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 264　动态路由模块可以拆成哪些部分？

**AI 参考回答**　意图提取、候选筛选、评分决策与兜底。记录置信度和最终结果，方便分段评测。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 271　意图识别树如何设计？

**AI 参考回答**　先分业务域再分具体操作，在叶子节点定义必需参数。低置信度时回到最近分叉点澄清。

[阳光保险 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sunshine-insurance-ai-app-first-round-2928627/)

## 288　ReAct 与思维树的搜索方式有何区别？

**AI 参考回答**　ReAct 依赖环境反馈逐步行动，思维树保留多个候选分支并评估剪枝，计算成本通常更高。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 358　长任务的拆分粒度怎样判断？

**AI 参考回答**　优先在有清晰输入、产物和独立验收条件处切分，避免协调成本高于并行节省。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 359　中途发现最初计划错误，如何修正？

**AI 参考回答**　冻结受影响分支，定位错误假设，保留仍有效产物，更新依赖和验收条件后再执行。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 360　动态重规划有哪些额外风险？

**AI 参考回答**　频繁改计划会浪费已完成工作、重复执行写入或偏离目标。用计划版本、变更预算和依赖检查约束。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 361　规划层与模型层的边界在哪里？

**AI 参考回答**　模型提出候选步骤，规划层校验依赖、资源、权限和目标，决定哪些建议可以进入执行图。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 443　LangGraph 的多个子图怎样传递状态？

**AI 参考回答**　共用字段可直接映射，私有状态由包装节点转换输入与输出。明确并发归并和命名空间。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 444　为什么把三个阶段拆成子图而非一条 Pipeline？

**AI 参考回答**　需要独立循环、局部状态或复用时拆图便于测试与恢复。纯顺序步骤保留流水线更简单。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 453　问题复杂度交给模型判断还是单独写模块？

**AI 参考回答**　明确的长度、风险与权限条件先用规则筛选，语义复杂度再用分类模型估计，按错误成本校准。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 454　如何把自由度高的 ReAct 变成可控的线上服务？

**AI 参考回答**　限制可用动作与预算，关键状态用代码验证，失败走有限回退。持续抽查真实轨迹并做版本回归。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 459　用户意图超出预设范围，什么时候追问，什么时候兜底？

**AI 参考回答**　信息不全但能力覆盖时追问，确认超出能力时说明限制并转可用入口，避免硬路由。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 460　规划器给执行器的任务消息应包含哪些内容？

**AI 参考回答**　包含子目标、依赖、输入引用、允许工具、预算及验收标准。执行器返回状态、产物与失败原因。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)
