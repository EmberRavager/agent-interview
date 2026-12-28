# 项目复盘 · 15 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 8 题](#easy) → [中等 · 4 题](#medium) → [困难 · 3 题](#hard)

<a name="easy"></a>

## 简单 · 8 题

### 103　团队项目里怎么说明个人贡献？

**简单 · AI 参考回答**　**我会用自己做出的一个关键决策和一份可核验的结果，说明个人职责的边界。**

先画清团队分工，再说明自己负责的接口、技术决策与验证结果，区分独立实现、共同设计和复用组件。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 历史](https://git-scm.com/docs/git-log)
- 开源实现　[Git 提交](https://github.com/git/git/blob/master/builtin/commit.c)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 227　Agent MVP 快速上线时优先保留什么？

**简单 · AI 参考回答**　**我会保留一条用户真能用完、结果能验证、失败能接管的任务路径。**

围绕一个高价值任务保留最短可用流程、失败兜底、权限边界与效果记录，延后低频功能。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 228　用户只反馈 Agent 很笨，怎么定位？

**简单 · AI 参考回答**　**先复现一个具体失败，再沿执行记录找到实际行为第一次偏离预期的位置。**

请用户给出预期结果和失败样例，回看首个偏离点，分别检查意图、证据、工具及回答。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 312　怎样说明项目已从演示走向真实使用？

**简单 · AI 参考回答**　**最有说服力的证据是目标用户反复用它完成了真实任务，并有可核验的结果。**

区分试用和生产流量，给出活跃用户、重复使用、完成率与上线后真实反馈，缺数据就说明。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-962406026928463872/)

### 313　从原有产品转向 Agent 时具体做了哪些工作？

**简单 · AI 参考回答**　**我会用同一项业务改造前后的执行路径，说明哪些决策交给了模型、哪些控制仍由程序负责。**

对照原流程说明新增的决策点、工具接入、状态管理和异常处理，再展示实际收益。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-962406026928463872/)

### 314　如何描述实际运行过的最长无人干预任务？

**简单 · AI 参考回答**　**用一条可核验的运行记录说明持续多久、实际做了什么，以及凭什么判定全程无人介入。**

提供脱敏轨迹，分别报告墙钟时长、执行时间、工具次数、人工介入点与最终验收。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

### 507　基于开源项目二次开发，如何说明自己的技术增量？

**简单 · AI 参考回答**　**先划清上游已有能力，再用代码差异和同口径测试证明自己解决了什么问题。**

对照上游版本列出新增能力、改动边界与验证结果，说明选择扩展还是修改核心的依据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 历史](https://git-scm.com/docs/git-log)
- 开源实现　[Git 提交](https://github.com/git/git/blob/master/builtin/commit.c)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[乐其电商 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/leqi-agent-dev-2940725/)

### 631　Agent 算法岗与后端岗如何划分职责？

**简单 · AI 参考回答**　前者侧重决策、数据与评测，后者保障状态、并发和可靠执行。接口契约与端到端验收需要共同负责。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

<a name="medium"></a>

## 中等 · 4 题

### 315　如何证明自研 Harness 已被其他业务复用？

**中等 · AI 参考回答**　列出真实接入团队、共用接口与定制部分，用接入时间或复用率说明收益和限制。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

### 599　Coding Agent 能快速搭出同类 Demo，如何体现工程贡献？

**中等 · AI 参考回答**　展示真实负载、失效案例和独立验收，具体说明自己对权限、恢复与成本做过什么取舍。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%B0%8F%E7%BA%A2%E4%B9%A6-ai-fullstack-2948201/)

### 796　入职首月只做工具调用稳定性，先做哪几件事？

**中等 · AI 参考回答**　建立按工具分组的成功率与延迟基线，按失败量排优先级，针对头部错误增加回放测试再灰度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-938174888861253632/)

### 950　简历写企业级 RAG，需要展示哪些可核实差异？

**中等 · AI 参考回答**　说明真实使用规模、权限边界、更新与删除时效、故障恢复和线上评测，区分实际部署与设计预案。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)

<a name="hard"></a>

## 困难 · 3 题

### 744　个人故障排查项目的定位成功率如何给出可信依据？

**困难 · AI 参考回答**　说明注入的故障类型、真实根因、样本量和命中判据，单列无法复现的情况及模拟环境局限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 795　业务急着上线但评测未通过，你如何决定？

**困难 · AI 参考回答**　区分安全红线和体验问题，阻断高风险路径。可逆场景限制流量并约定回滚阈值和负责人。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 灰度发布与回滚](https://sre.google/workbook/canarying-releases/)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-938174888861253632/)

### 800　怎样证明 Agent 实际缩短了业务流程？

**困难 · AI 参考回答**　取同类任务按难度分组，分别统计人工流程和引入 Agent 后的等待、操作、复核及返工时间。把失败转人工也算进去，用总工时除以成功交付件数，再比较中位完成时长和尾部延迟。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-llm-algorithm-2931615/)
