# 评测与优化 · 78 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 20 题](#easy) → [中等 · 36 题](#medium) → [困难 · 22 题](#hard)

<a name="easy"></a>

## 简单 · 20 题

### 053　指标很多，怎样选出最能体现业务目标的一项？

**简单 · AI 参考回答**　**主指标应该衡量用户最终拿到的结果，并配上能暴露严重副作用的约束指标。**

先确定用户最终要完成什么。订票看符合条件且确认成功的订单，不能拿工具返回成功代替。主指标用任务达成率，同时给误扣费、超时和费用设上限，防止单项收益掩盖严重退化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 060　怎么量化意图识别有没有分对？

**简单 · AI 参考回答**　**我会在标注集上按意图分别看漏判和误判，再用下游任务成功率确认分类有没有实际价值。**

先让标注者明确意图边界。单意图看混淆矩阵和各类精确率、召回率，多意图再看标签集合与部分命中。对未知意图检查是否会错误执行，最终用下游任务成功率核对分类收益。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

### 142　Agent 任务完成率的分母和分子怎么算？

**简单 · AI 参考回答**　**任务完成率等于预算内通过全部必需验收条件的任务数除以有效任务总数。**

分母为预先界定的有效任务实例，分子为预算内满足全部必要条件的实例。一次任务内部重试不重复计数。超时与系统异常要按预设规则计入失败或另列，公开排除数量与原因。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[魔搭 EvalScope · 失败样本处理](https://evalscope.readthedocs.io/zh-cn/latest/get_started/basic_usage.html)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 143　任务完成率和研发实际采纳率为什么会不同？

**简单 · AI 参考回答**　**完成率衡量任务有没有做对，采纳率还取决于交付物值不值得合入和长期维护。**

评测通过只说明补丁满足已测条件，采纳还受代码风格、兼容性、维护成本和需求变化影响。分别统计生成、测试通过、合并和后续回退，用拒绝原因区分测试盲区和交付流程问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 195　人工 Review 评测集时应剔除什么？

**简单 · AI 参考回答**　**应剔除无法可靠评分或污染评测结果的样本，保留能暴露模型弱点的有效难题。**

排除题意无法判定、关键上下文缺失、答案过时和训练泄漏的样本。近重复题合并或分组。疑难题只要有明确判据就保留，不能因为模型答错就删，排除项要留原因。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 196　怎样统计工具调用次数、成功率和禁用工具使用？

**简单 · AI 参考回答**　**先分清模型提出了多少次、运行时放行了多少次、工具实际成功了多少次。**

按任务与调用 ID 记录提出、批准、执行和成功四个阶段。物理重试次数与逻辑调用次数分开统计。禁用工具既要报模型尝试次数，也要报实际越权执行次数，检查拦截是否生效。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry · 轨迹与子跨度](https://opentelemetry.io/docs/concepts/signals/traces/)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 206　Agent 上线后除了业务效果，还监控什么？

**简单 · AI 参考回答**　**我会同时监控服务健康、每次任务的资源消耗和动作是否越过授权边界。**

监测请求量、错误、饱和度和端到端延迟，额外记录模型消耗、工具超时、重试、循环中止与人工接管。按版本和租户分组，告警优先针对影响用户的症状，轨迹用于定位原因。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 在线监控](https://sre.google/sre-book/monitoring-distributed-systems/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

### 207　怎样定位 Agent 的耗时环节？

**简单 · AI 参考回答**　**先看单次任务的关键路径，找出用户等得最久的那一步。**

从入口到交付建立一条轨迹，将排队、模型首字、输出生成、检索和工具执行分成子跨度。并行步骤看最长依赖路径，串行重试单独计时。对照正常与慢请求，区分调用变多和单次变慢。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry · 轨迹与子跨度](https://opentelemetry.io/docs/concepts/signals/traces/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

### 233　用户点赞与点踩能否证明回答质量改善？

**简单 · AI 参考回答**　**点赞率能反映反馈者的体验，但用户构成和反馈意愿变化也会让它上升。**

不能单独证明。愿意反馈的用户可能有选择偏差，迎合式答案也可能获赞。随机抽取有反馈和无反馈的会话做盲评，结合事实准确、任务完成和再次求助情况，必要时做随机分流实验。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[迎合行为研究 · 人类偏好与事实性](https://arxiv.org/html/2310.13548v1)（正文选读）研究分析用户偏好对迎合行为的影响，用户认可不总等于事实正确。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

### 248　长任务增加 Harness 就一定省 token 吗？

**简单 · AI 参考回答**　**只有少读的历史和少走的弯路超过维护状态的额外开销，才会省 token。**

不一定。压缩和卸载能减少后续输入，但规划、摘要、检查和重试也会发起额外调用。用相同长任务比较累计输入输出、成功率和每次成功成本，避免只看某一轮上下文缩短。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 249　Hit@K、Recall@K 和 MRR 分别衡量什么？

**简单 · AI 参考回答**　**Hit@K 看有没有命中，Recall@K 看找得全不全，MRR 看第一个正确结果排得多靠前。**

Hit@K 看前 K 项是否至少命中一个相关结果，Recall@K 看找回多少比例的全部相关项。MRR 对每个查询取首个相关结果排名的倒数再平均，未命中记零。多证据问题还需单看完整覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Sentence Transformers · 排名指标计算](https://github.com/huggingface/sentence-transformers/blob/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 253　好案例和坏案例都要回流吗？

**简单 · AI 参考回答**　**两类都要，正例用来防止改坏原有能力，负例用来验证问题是否真正修复。**

正例可沉淀成基线，负例补成回归测试。先去重、脱敏、核验事实，再决定改知识、提示还是工具。训练样本与独立验收样本要分开，避免把直接记住答案当作能力提升。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

### 274　操作步骤减少约 60% 是如何计算的？

**简单 · AI 参考回答**　**在相同任务和计数口径下，用减少的人工步骤数除以原步骤数，才得到降幅。**

先定义一步是一次人工操作、模型轮次还是工具调用。按同类任务和相同起止点，用旧步骤数减新步骤数再除旧值。例如平均从 10 步到 4 步是减少 60%，同时报告失败和人工返工。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 299　相同查询由两个 QA 执行，报告必须逐字相同吗？

**简单 · AI 参考回答**　**不要求逐字相同，但相同数据快照和口径下，关键事实与结论应当一致。**

先约定必须一致的事实、风险等级和最终状态，允许表达顺序或措辞不同。对于确定性的接口参数和数值用精确比较，开放式解释按证据与量表评分，分歧项交第三方复核。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

### 592　排查 Agent 需要保存完整内部推理吗？

**简单 · AI 参考回答**　通常不需要保存完整内部推理。记录可观察的请求版本、工具选择、参数摘要、回执、状态差异和验收结果，已足以重建大多数故障。对用户数据做脱敏和分级访问，按需保留最小复现场景。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

### 600　为什么用每次任务成本衡量 Agent，而非单次调用价格？

**简单 · AI 参考回答**　一次调用便宜的模型可能需要更多轮次、重试和人工修复。用同一观察期所有任务的模型、工具与可统计人工费用，除以真实成功任务数。失败成本也要算入，成功数为零时单独报告。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E9%80%9A%E7%94%A8-agent-three-rounds-963452523304456192/)

### 669　知识库命中率、引用准确率和回答准确率怎么区分？

**简单 · AI 参考回答**　命中率看候选中是否包含所需证据。引用准确率看实际引用能否支持对应断言。回答准确率看最终结论是否正确。分别标注三层，同一问题可能找到了正确文档，却引用错段或生成错数值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Ragas · 逐句判断参考答案的上下文覆盖](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_context_recall.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 670　测得接口 P95 约 500ms，如何解释测量口径？

**简单 · AI 参考回答**　说清计时起点、终点、时间窗、样本量、并发和失败处理。P95 约 500 毫秒表示这个分位附近有约 95% 的请求耗时不超过该值。直方图存在桶估算误差，不能直接平均各实例的 P95。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Prometheus · 直方图与分位数](https://prometheus.io/docs/practices/histograms/)
- 开源实现　[Prometheus Python · Histogram](https://github.com/prometheus/client_python/blob/master/prometheus_client/metrics.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[Milvus 2.2 历史压测 · 副本、并发与延迟](https://milvus.io/docs/zh/benchmark.md)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 805　衡量出行 Agent 的服务质量，准确率之外还看什么？

**简单 · AI 参考回答**　以完成正确行程、解决订单问题等业务结果为主，同时看首次解决率、等待时间和转人工。把错误地点、重复叫车和错误扣费列为单独风险，按高峰期与异常天气分组，核查极端体验。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 在线监控](https://sre.google/sre-book/monitoring-distributed-systems/)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 825　用同一模型生成答案再给自己打分有什么偏差？

**简单 · AI 参考回答**　同模型可能偏爱熟悉的风格并重复生成时的知识错误。隐藏来源，用独立参考答案或程序检查可验证事实。抽样换不同模型和人工盲评，比较同源与异源答案的误判差异。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[FastChat · 单答评分与成对比较](https://github.com/lm-sys/FastChat/blob/main/fastchat/llm_judge/common.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

<a name="medium"></a>

## 中等 · 36 题

### 051　如何设计 Agent 的评测集并维护 Golden Set？

**中等 · AI 参考回答**　从真实任务按流量、难度和风险分层取样，补齐拒答、改口与工具失败。每例固定环境、预期最终状态和禁止动作。黄金集双人复核、版本化冻结，线上新故障先进入回归集，避免边调参数边改考卷。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 052　AI 生成的评测数据如何保证质量和覆盖度？

**中等 · AI 参考回答**　用业务场景和行为类型组成覆盖矩阵，按缺口生成样本。自动去重、校验引用和答案可判定性，再分层人工抽检。保留独立的真实请求集，观察合成集的提升能否迁移到线上问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

### 054　评测集覆盖不全，怎么发现遗漏？

**中等 · AI 参考回答**　将线上意图、语言、权限和失败类型分布与测试集对齐，找高流量低覆盖区域。对关键任务做改写、否定和条件变化测试。即使流量少，涉及重要副作用的场景也应保留独立回归集。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 055　如何用模型辅助人工评测，关注哪些指标？

**中等 · AI 参考回答**　用明确量表和正反例让模型预评，输出分项分数与可核查证据。对争议、临界和高风险样本做人工盲审。按类别比较与专家的一致率、漏判和误判，定期复查裁判漂移。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[FastChat · 单答评分与成对比较](https://github.com/lm-sys/FastChat/blob/main/fastchat/llm_judge/common.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

### 056　RAGAS 评测出现 NaN 怎么查？

**中等 · AI 参考回答**　先保留失败行并看指标所需字段。对支持 raise_exceptions 的 Ragas evaluate 接口，用单条样本打开异常，检查超时、模型解析与缺字段。分别报告有效样本数和失败率，不能静默丢弃 NaN。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · evaluate 的异常处理](https://docs.ragas.io/en/stable/references/evaluate/)
- 开源实现　[Ragas · evaluate 的 raise_exceptions](https://github.com/explodinggradients/ragas/blob/main/src/ragas/evaluation.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[魔搭 EvalScope · 失败样本处理](https://evalscope.readthedocs.io/zh-cn/latest/get_started/basic_usage.html)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

### 136　怎样评测一个 Skill 写得好不好？

**中等 · AI 参考回答**　分开测该触发时能否选中、相似场景会不会误触发，以及触发后能否完成任务。比较开启与关闭技能时的最终状态、违规操作和成本，保留一批技能描述没有出现过的问法。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 193　真实对话 Trace 如何用于改进 Agent、Skill 和 CLI？

**中等 · AI 参考回答**　将一条脱敏轨迹还原成目标、工具、参数、结果和最终状态，找到第一次偏离。选错技能就修触发条件，命令参数错就修接口约束，执行异常则单独处理工具。用同一条轨迹回放验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 194　怎样把业务 Oncall 问题沉淀为评测案例？

**中等 · AI 参考回答**　记录告警发生时的环境快照、可用工具、已知根因与禁止动作，移除个人信息和答案泄漏。把诊断依据与恢复条件设为检查项，补一个症状相似但根因不同的反例。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 197　如何把确定性指标和模型评审组合成报告？

**中等 · AI 参考回答**　状态变更、格式和权限由确定性规则检查，解释质量与表达再交给模型评分。报告先列硬约束失败，再列分项成绩、样本数和人工复核结果，不能用高文案分抵消错误操作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 198　怎样针对低分样本优化某个 Skill？

**中等 · AI 参考回答**　按触发错误、缺失输入、执行错误和验收失败给低分样本分类。只改对应规则或工具说明，保留不同表达的同类题与相邻技能反例。复测目标任务，也看是否增加误触发。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 智能体分步评估](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 240　测开岗位如何保障 Agent 产品质量？

**中等 · AI 参考回答**　分层覆盖工具契约、状态转移、端到端任务和线上灰度。固定样本多次运行，同时记录单次成功和连续可靠性。对越权、重复扣款等行为设置单独失败条件，保留完整可重放环境。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-test-development-second-round-2915577/)

### 247　工具调用次数减少，为什么 token 消耗反而上升？

**中等 · AI 参考回答**　按轮统计输入、输出和缓存命中。一次返回大段日志、反复重发长历史或更长的生成，都可能抵消工具次数下降。按任务汇总每步增量，再核对计费规则与失败重试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 294　Agent 自进化系统的轨迹层和知识层各存什么？

**中等 · AI 参考回答**　轨迹层保留当次目标、输入引用、动作、结果和版本，便于回放。知识层只收纳经过验证、带适用条件和反例的经验，关联来源轨迹。经验失效时可以撤销，不应改写原始记录。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 297　如何判断测试报告覆盖了本次需求改动？

**中等 · AI 参考回答**　把需求拆成验收条件，逐条关联改动位置、测试用例和结果。缺陷修复要验证旧代码能复现、新代码通过，并保证原来通过的测试仍然通过。单看行覆盖率无法证明业务行为已覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

### 298　新功能没有历史工单，如何设计测试？

**中等 · AI 参考回答**　从需求约束列正常路径、边界值、缺参、越权和失败恢复。对同义改写检查结果是否稳定，对否定或目标变化检查动作是否随之改变。上线后用真实反馈修正样本权重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

### 300　测试环境变化导致结果波动，如何控制？

**中等 · AI 参考回答**　固定模型与依赖版本、工具响应、时钟、数据快照和初始账户状态。每次运行重置副作用，多次重复记录方差。另保留一条连接真实服务的测试线，用于发现回放环境看不到的变化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

### 336　人工归因 Agent 失败时怎么统一标准？

**中等 · AI 参考回答**　约定按首个可确认的错误节点归因，区分需求理解、规划、工具、环境与验收。每类附判定条件和反例，允许记录次生错误。多人盲标同批轨迹，定期讨论分歧并修订规则。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 智能体分步评估](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 438　只比对工具序列和只检查最终状态分别会漏掉什么？

**中等 · AI 参考回答**　只比调用序列会误杀不同但正确的路径，也可能放过参数错误。只看最终状态可能漏掉中途越权或不必要操作。应检查目标状态、必要先后关系、禁止动作和实际副作用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 439　如何重复测试用户确认后组织者突然改时长的场景？

**中等 · AI 参考回答**　把确认前的日程和资源状态保存为快照，在确认后按固定事件顺序注入时长变更。断言旧确认失效、重新检查冲突并请求确认。每轮重置日程，核查没有重复创建或覆盖更新。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 440　任务分组下微平均和宏平均为什么可能改变排名？

**中等 · AI 参考回答**　微平均先汇总所有成功数与样本数，大组影响更大。宏平均先算各组成功率再等权平均。若模型在大组进步、小组退化，两项可能反向变化。发布前应选定主要口径和关键组最低要求。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 458　LLM 评审可能偏好哪些答案，怎样修正？

**中等 · AI 参考回答**　模型裁判可能偏爱靠前、更长或和自己风格相似的答案。隐藏模型名并交换顺序复评，按事实与覆盖度逐项打分。用人工标注校准，检查不同长度和模型家族上的偏差。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[FastChat · 单答评分与成对比较](https://github.com/lm-sys/FastChat/blob/main/fastchat/llm_judge/common.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 524　怎样沿责任链定位最早的 Agent 错误？

**中等 · AI 参考回答**　从最终失败倒查各节点输入和输出，再从头找第一个违反预期的节点。用正确中间结果替换该节点输出后回放下游。若仍失败，继续记录独立故障，避免把最后一个报错当根因。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 智能体分步评估](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 566　如何从会话 ID 找回每次模型调用的开销？

**中等 · AI 参考回答**　用会话 ID 查询所有任务轨迹，按模型调用跨度汇总模型名、输入输出量、缓存用量和重试。按调用时生效的价格表计算，缺少 usage 的记录单独列出，避免父级汇总与子调用重复计费。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry · 轨迹与子跨度](https://opentelemetry.io/docs/concepts/signals/traces/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

### 595　金融问答评测集要覆盖哪些特殊情况？

**中等 · AI 参考回答**　覆盖报表抽取、时间口径、货币与单位换算、跨期比较和来源引用，再加入过期资料、信息不足与权限边界。数值按可复算结果判定，关键风险项单列，避免高频简单问答冲淡严重错误。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[FinBen · 金融任务评测](https://arxiv.org/html/2402.12659v1)（正文选读）FinBen 覆盖多类金融任务，领域测评仍需补充具体业务规则。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

### 623　优化执行时间后如何确认没有牺牲质量？

**中等 · AI 参考回答**　相同负载下成对比较新旧版本的完成率、错误类型、长尾耗时和成功成本。检查是否因提前退出或减少验证而变快。预设允许的质量退化上限，再通过灰度确认线上表现。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 灰度发布与回滚](https://sre.google/workbook/canarying-releases/)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

### 624　Agent 需要输出结构化评分，怎样设计评分字段？

**中等 · AI 参考回答**　包含样本 ID、量表版本、各维度得分、证据位置、错误类别及无法判定标记。程序校验取值与必填字段，严重违规独立判定。缺少证据的评分转人工，避免用默认零分混淆失败和未评。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 评测集与人工校准](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 开源实现　[FastChat · 单答评分与成对比较](https://github.com/lm-sys/FastChat/blob/main/fastchat/llm_judge/common.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

### 626　自动研究流程里如何比较两个 Skill？

**中等 · AI 参考回答**　为两个技能提供相同问题、资料访问范围和时间预算，盲评结论正确性、引用覆盖与可复现性。按主题分组比较来源质量、调用次数和成本，避免把报告更长或链接更多当成研究更好。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

### 653　把该转人工的问题错判为自动处理，如何发现？

**中等 · AI 参考回答**　把必须转人工定义为正类，抽查实际自动处理的请求并标注正确去向。统计漏转数量和漏转率，按风险等级分组。高风险类别可提高转人工敏感度，同时检查误转量及人工接待能力。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

### 655　如何验证备用模型降级真的可用？

**中等 · AI 参考回答**　在隔离流量注入主模型超时、限流和异常响应，检查是否按时切换、备用模型能否正确使用工具和保留任务状态。恢复时逐步切回，核对没有重复写入，比较降级期间的质量损失。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 灰度发布与回滚](https://sre.google/workbook/canarying-releases/)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

### 674　工具描述修改后如何验证历史任务没退化？

**中等 · AI 参考回答**　固定模型与参数模式，只替换工具描述。回放历史任务、容易混淆的相邻工具和无需调用的请求，比较选择率、参数正确性、禁用调用与最终业务状态，避免只看工具调用次数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 智能体分步评估](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-2942408/)

### 724　如何衡量动态注入上下文是否有效？

**中等 · AI 参考回答**　固定任务、模型和工具，对照固定全量上下文、动态选择和只看近期消息。测任务通过、必要约束遗漏、无关敏感信息暴露及输入费用。对长任务单列跨轮条件是否保留。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

### 731　专业术语召回率 71%，如何定位漏掉的部分？

**中等 · AI 参考回答**　先确认 71% 的分母是问题还是全部相关证据。对漏例按原文是否存在、术语是否被拆坏、索引是否可见、候选是否命中和重排是否保留逐级检查。用同一漏例集回放各项修复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Sentence Transformers · 排名指标计算](https://github.com/huggingface/sentence-transformers/blob/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

### 823　如何比较受控编辑和直接改文件的效果？

**中等 · AI 参考回答**　在相同仓库快照和需求上做成对实验，分别让模型直接编辑和提交受限补丁。检查目标缺陷是否修复、旧测试是否回退、是否触及禁改文件。再比较人工修复次数与时间开销。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

### 826　人工评测员意见不一致如何处理？

**中等 · AI 参考回答**　先用相同锚点样本校准量表，再独立盲标。两名评审的类别判定可同时看原始一致率和 Cohen’s κ，等级标签可使用加权版本。复盘高分歧类别，修订定义后在新样本复测。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

### 906　座舱助手的体验怎么量化？

**中等 · AI 参考回答**　按噪声、口音、语速和车辆状态构造场景，分别看唤醒、识别、意图、设备执行与反馈。端到端记录一次完成率、首次反馈时间和打断成功率，安全误操作单列并用设备实际状态复核。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 在线监控](https://sre.google/sre-book/monitoring-distributed-systems/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 934　多花一分钟能提高二三十个百分点准确率，怎么决定是否接受？

**中等 · AI 参考回答**　先确认准确率增幅在独立样本上是否稳定，再按错误代价和可接受等待时间分层。高风险任务可启用慢速复核，简单任务走快速路径。线上同时看放弃率、最终完成率和额外费用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

<a name="hard"></a>

## 困难 · 22 题

### 057　换了更强的模型，任务完成率反而下降，怎么定位？

**困难 · AI 参考回答**　固定工具、数据和任务预算，用相同输入回放新旧模型。对齐第一次决策差异，依次检查工具选择、参数格式、上下文截断和停止条件。若模型本身没错，再查适配器与评测器是否兼容。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 智能体分步评估](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

### 058　怎样证明提升来自运行时，而非换模型或测试集泄漏？

**困难 · AI 参考回答**　锁定模型版本、提示和工具环境，只切换运行时，在未参与调优的任务上重复测试。按来源与时间隔离近重复样本，记录每次调用和预算。若运行时自带提示差异，需单列其贡献或说明无法分开。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

### 059　单 Agent 与多 Agent 怎样做对照评测？

**困难 · AI 参考回答**　同一批任务、模型和工具下，一组控制总 token 或费用，另一组比较固定时间内的效果。分别统计完成率、重复工作、协调失败和尾延迟。按任务是否能并行拆解分组，避免只报平均值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 144　线上 Bad Case 怎样自动发现并反哺迭代？

**困难 · AI 参考回答**　线上先用超时、重复调用、用户纠正和异常转人工筛候选，保留脱敏轨迹。按首次错误节点聚类，人工确认后转成可复现用例。修复后同时跑目标案例和独立回归集，再观察线上复发率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 252　怎样找到召回率提升最大的那项改动？

**困难 · AI 参考回答**　固定语料、查询、标注和候选数，分别关闭改写、混合检索、重排等模块，比较同一批问题的召回变化。若两项能力互相依赖，补做组合实验，并检查增益集中在哪类查询。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[Sentence Transformers · 排名指标计算](https://github.com/huggingface/sentence-transformers/blob/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

### 273　意图准确率从 70% 到 88%，怎么证明？

**困难 · AI 参考回答**　同一标注规范、同一未见测试集上比较两个版本，70% 到 88% 是提高 18 个百分点。报告样本量与逐类混淆，检查是否只改善头部类别。保留成对预测，可用配对重采样估计不确定性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 295　自进化什么时候触发，产物怎样上线？

**困难 · AI 参考回答**　相同失败反复出现或重要指标退化时产生改进候选。候选必须通过独立回归与风险检查，按版本小流量发布。保留旧版本、停止条件和责任人，避免系统用自身产生的样本给自己验收。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 灰度发布与回滚](https://sre.google/workbook/canarying-releases/)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 329　如何证明 goal loop 提升了任务效果？

**困难 · AI 参考回答**　固定任务与总预算，分别运行有无目标检查循环的版本。比较真实完成率、错误宣告完成、重复操作和额外轮数。再对原先无法结束的任务单独回放，看提升是否来自更好的判断。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[上海某中厂 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/company-agent-development-2939011/)

### 337　自动生成评测集怎样确保引用的是正确信息？

**困难 · AI 参考回答**　为案例绑定文档版本、片段 ID 和原文范围。生成后独立核对每条参考断言能否由指定段落推出，再抽查相似版本和数字。只验证链接能打开不足以证明引用支持答案。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 441　三组样本量为 80、10、10，成功数从 76、7、6 变成 79、8、3，应该发布吗？

**困难 · AI 参考回答**　总成功率从 89% 升到 90%，三组等权平均却从约 75% 降至 69.6%。第三组从 60% 跌至 30%，每组只有十例的部分波动较大。先核查第三组风险和失败原因并补样，再决定放量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[scikit-learn · 分类与聚合指标](https://scikit-learn.org/stable/modules/model_evaluation.html)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 442　模型和工具描述一起换了，回归预算有限如何归因？

**困难 · AI 参考回答**　优先回放新旧版本结果不一致的样本，补测旧模型配新描述、新模型配旧描述，形成四组。分别估计单因素和交互影响，再用随机留出样本确认，避免把差异样本的结论外推到全部流量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 504　准确率从 72% 到 91%，你个人的改动贡献多少？

**困难 · AI 参考回答**　72% 到 91% 是整体提高 19 个百分点。固定测试集、模型和预算，在新系统中撤掉我的改动，看表现回落多少，再在旧系统单独加入做对照。若有明显交互，报告条件下的增益，不强行拆分总分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-development-intern-second-interview-964293338499158016/)

### 523　离线得分提高，线上却只会迎合和回避操作，怎么查？

**困难 · AI 参考回答**　检查离线判分是否奖励迎合用户、冗长解释或保守拒绝。增加用户前提错误、应该实际操作和必须拒绝的成对任务。分别核对真实状态、无理由拒绝率和用户纠正率，再校准裁判。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[迎合行为研究 · 人类偏好与事实性](https://arxiv.org/html/2310.13548v1)（正文选读）研究分析用户偏好对迎合行为的影响，用户认可不总等于事实正确。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 625　如何公平比较两套 Agent 的 Benchmark？

**困难 · AI 参考回答**　锁定数据版本、环境与验收标准，公开模型、工具权限、调用预算和超时。按任务重复运行，报告质量、成本和结果分布。区分等预算对照与各自最佳配置，不能混用两种排名。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · 多次试验与 pass^k](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/run.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

### 654　怎样分别量化 query 改写和 rerank 的贡献？

**困难 · AI 参考回答**　比较原查询、只改写、只重排、两者都用四组。改写看候选覆盖，重排在固定候选上看前排名次，最终比较回答正确率。联合收益与单项收益之和的差异反映交互影响。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[Sentence Transformers · 排名指标计算](https://github.com/huggingface/sentence-transformers/blob/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py)
- 论文与评测　[RAG 实验 · 多阶段组合、质量与效率](https://arxiv.org/html/2407.01219v1)（正文选读）论文实测了多种 RAG 组件组合，块大小和重叠量属于实验设置。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

### 704　线上无法逐条标注，怎么观察检索质量？

**困难 · AI 参考回答**　日志记录查询、候选排名、实际引用和反馈。把改问、点踩和人工接管当作异常线索，同时随机抽正常流量做标注。按意图估计漏召并用固定样本回放，点击量不能直接代替相关性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[Sentence Transformers · 排名指标计算](https://github.com/huggingface/sentence-transformers/blob/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[腾讯 WeKnora · 解析、重建、知识引用和 Wiki](https://github.com/Tencent/WeKnora/blob/main/README_CN.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

### 707　忠实度评测怎么建立金标并检查判分稳定性？

**困难 · AI 参考回答**　将答案拆成原子断言，让两名标注者独立判断指定证据是否支持，并保存对应语句。争议项仲裁后冻结金标。重复运行模型评审，对比一致率与误判类别，换裁判版本时重新校准。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-llm-application-algorithm-949374159144902656/)

### 739　怎样证明收益来自本体结构而非人工整理？

**困难 · AI 参考回答**　设原始文本、人工清洗后文本、同一份清洗数据再建本体三组，固定模型和检索预算。第二组对第一组估算整理收益，第三组对第二组估算结构增益。按跨关系和简单查找分别看结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 全局和局部查询](https://microsoft.github.io/graphrag/query/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[KAG · 领域知识与逻辑推理](https://arxiv.org/html/2409.13731v1)（正文选读）KAG 维护文本块与知识结构的双向索引，用于回查证据和关系推理。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 860　模型节点除了覆盖分支，还应怎样验证异步回调？

**困难 · AI 参考回答**　用可控时钟和模拟服务注入正常、重复、乱序、超时后迟到和永不返回。断言任务只能按允许的状态转移，回调 ID 重放不会产生第二次副作用，取消后的旧响应不能恢复任务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

### 931　两位同事各做一套 RAG，负责人如何决定上线哪套？

**困难 · AI 参考回答**　用同一语料快照、权限规则和代表性问题盲测。先过数据隔离、错误引用和拒答要求，再看召回、答案质量、尾延迟、更新时效与成本。对关键差异做小流量验证并评估维护负担。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[RAGAS · 检索与生成分开评估](https://arxiv.org/html/2309.15217v1)（正文选读）评测框架将证据相关性、回答相关性和忠实度分别处理。
- 国内开发实践　[网易有道 QAnything · 两阶段排序和元数据](https://github.com/netease-youdao/QAnything/blob/master/README_zh.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-cloud-ai-application-first-round-2913841/)

### 933　代码助手加载的内部知识有没有被实际采纳，如何衡量？

**困难 · AI 参考回答**　将检索条目、生成补丁与最终提交关联，区分被加载、被正确应用和最终保留三个阶段。抽检被拒绝的原因，并比较有无知识注入时同类任务的通过率，避免把加载次数当采纳次数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 会话、轨迹与运行记录](https://docs.langchain.com/langsmith/observability-concepts)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

### 995　怎样把人工失败归因逐步自动化？

**困难 · AI 参考回答**　先由人工定义失败类型和首错判据，工具超时、参数非法等用规则判定，语义误解交模型辅助标注并附证据位置。低置信样本保留人工仲裁，定期抽样比较机器与人工的一致性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 智能体分步评估](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[MAST · 多智能体失败轨迹分类](https://arxiv.org/html/2503.13657v1)（正文选读）MAST 从轨迹归纳失败类型，包括协作偏差、任务规范和验证问题。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-ai-agent-qiuzhao-931015480939204608/)
