# 提示词工程 · 16 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 11 题](#easy) → [中等 · 3 题](#medium) → [困难 · 2 题](#hard)

<a name="easy"></a>

## 简单 · 11 题

### 029　系统提示词应该分成哪些层？

**简单 · AI 参考回答**　**我会按职责把系统提示词拆成身份与权限边界、任务规则和输出契约三层。**

例如客服的角色长期稳定，退货规则按业务版本更新，工单字段由下游接口决定。检索来的手册单独标明来源，不能让手册内容改写权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示](https://developers.openai.com/api/docs/guides/prompt-engineering/)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[GPT-3](https://arxiv.org/abs/2005.14165)（摘要）对照零样本与少样本提示。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

### 030　系统提示词在调用链的哪个位置加载？

**简单 · AI 参考回答**　**基础模板可以在启动时读取，最终生效的系统指令要在每次模型请求发出前组装。**

同一个用户切换工作区后，允许使用的工具可能不同。要定位指令失效，我会检查中间件处理后的最终消息，日志只记模板版本和脱敏差异。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示](https://developers.openai.com/api/docs/guides/prompt-engineering/)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[GPT-3](https://arxiv.org/abs/2005.14165)（摘要）对照零样本与少样本提示。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

### 220　Few-shot 怎样减少输出格式波动？

**简单 · AI 参考回答**　**Few-shot 用输入输出样例展示格式约定，尤其能减少缺字段时模型自行发挥。**

给出覆盖典型和边界输入的同格式示例，明确空值与异常表示，最后用解析器校验。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 结构化输出](https://developers.openai.com/api/docs/guides/structured-outputs/)
- 开源实现　[OpenAI 解析](https://github.com/openai/openai-python/blob/main/src/openai/lib/_parsing/_completions.py)
- 论文与评测　[GPT-3](https://arxiv.org/abs/2005.14165)（摘要）对照零样本与少样本提示。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 221　怎样用反例提高 Prompt 鲁棒性？

**简单 · AI 参考回答**　**反例要说明两种相似输入在什么条件下应该得到不同处理。**

并列易混淆的错误和正确行为，解释判定边界，再用未见过的变体测试误判率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示](https://developers.openai.com/api/docs/guides/prompt-engineering/)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 547　为什么把改写后的 Query 表达成 JSON？

**简单 · AI 参考回答**　把关键词、实体、时间范围和过滤条件拆开验证，避免检索层再次猜测自然语言中的约束。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 结构化输出](https://developers.openai.com/api/docs/guides/structured-outputs/)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[Rewrite-Retrieve-Read · 查询改写](https://arxiv.org/html/2305.14283v1)（正文选读）研究把改写作为可单独优化的组件，需要结合下游问答验证。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

### 743　当前时间能直接放在系统提示第一行吗？

**简单 · AI 参考回答**　可以，但每次变化的时间戳会让共享前缀很短，影响依赖精确前缀匹配的缓存。固定规则和工具定义尽量保持稳定，临近本次请求再给出带时区的时间。用缓存命中词元数验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示缓存](https://developers.openai.com/api/docs/guides/prompt-caching/)
- 开源实现　[vLLM 缓存块](https://github.com/vllm-project/vllm/blob/main/vllm/v1/core/kv_cache_manager.py)
- 论文与评测　[PagedAttention](https://arxiv.org/abs/2309.06180)（摘要）动态管理 KV 内存以改善推理吞吐。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 901　工具定义放在提示前部有什么工程考虑？

**简单 · AI 参考回答**　如果供应商支持前缀缓存，稳定的工具定义及排序有利于复用。接口单独接收 tools 时按协议传递，别再手工重复拼进提示。对比缓存命中与工具误选率，不能为命中缓存暴露越权工具。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示缓存](https://developers.openai.com/api/docs/guides/prompt-caching/)
- 开源实现　[vLLM 缓存块](https://github.com/vllm-project/vllm/blob/main/vllm/v1/core/kv_cache_manager.py)
- 论文与评测　[PagedAttention](https://arxiv.org/abs/2309.06180)（摘要）动态管理 KV 内存以改善推理吞吐。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-llm-agent-first-round-2932053/)

### 910　网页生成前做 Prompt 增强有什么价值？

**简单 · AI 参考回答**　把口语化要求转成布局、组件状态和验收条件，标明缺失项，防止擅自扩展需求。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)
- 开源实现　[Playwright 截图](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/screenshotter.ts)
- 论文与评测　[Design2Code](https://arxiv.org/abs/2403.03163)（摘要）网页生成可从渲染与视觉维度评估。
- 国内开发实践　[蚂蚁 Ant Design](https://github.com/ant-design/ant-design/blob/master/README-zh_CN.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

### 942　样本少时，意图分类用零样本还是少样本提示？

**简单 · AI 参考回答**　先以标签定义测零样本基线，再针对易混类别放入边界示例，用留出集观察混淆变化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示](https://developers.openai.com/api/docs/guides/prompt-engineering/)
- 开源实现　[scikit-learn 1.6 · 混淆矩阵、分类指标及一致性](https://github.com/scikit-learn/scikit-learn/blob/1.6.X/sklearn/metrics/_classification.py)
- 论文与评测　[GPT-3](https://arxiv.org/abs/2005.14165)（摘要）对照零样本与少样本提示。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[哔哩哔哩 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bilibili-ai-agent-development-first-round-933730597812334592/)

### 986　编码助手总是给英文说明，怎样稳定改为中文？

**简单 · AI 参考回答**　在项目指令中明确说明文字用中文，标识符和原始日志保留原样，交付前对说明字段做语言检查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Codex 项目指令](https://developers.openai.com/codex/guides/agents-md/)
- 开源实现　[Pi Session](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/src/core/agent-session.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

### 994　提示词已要求只输出 JSON，仍混入解释文本怎么办？

**简单 · AI 参考回答**　接口支持时启用严格结构化输出，声明必填字段和允许值。客户端先区分拒答、截断和正常完成，再解析并校验业务规则。失败时带字段错误限次重试，别靠截取首尾花括号恢复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 结构化输出](https://developers.openai.com/api/docs/guides/structured-outputs/)
- 开源实现　[OpenAI 解析](https://github.com/openai/openai-python/blob/main/src/openai/lib/_parsing/_completions.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hundsun-ai-app-2916725/)

<a name="medium"></a>

## 中等 · 3 题

### 023　压缩提示词怎么写？漏掉关键信息怎么补救？

**中等 · AI 参考回答**　提示中要求按目标、硬约束、已确认事实、未决项和原文位置输出，缺失写未知。订单号等关键字段另存结构化状态。压缩后比对必填字段，漏项按引用回读原文再生成。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 178　Prompt 迭代哪些步骤可以自动化？

**中等 · AI 参考回答**　模型提出候选版本，固定样本自动回归，人工抽查边界案例。保留独立测试集和回滚版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示优化](https://developers.openai.com/api/docs/guides/prompt-optimizer/)
- 开源实现　[DSPy 优化实现](https://github.com/stanfordnlp/dspy/blob/main/dspy/teleprompt/mipro_optimizer_v2.py)
- 论文与评测　[DSPy](https://arxiv.org/abs/2310.03714)（摘要）基于指标优化语言模型管线。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

### 780　Skill、MCP 工具和用户请求如何组装进一次模型调用？

**中等 · AI 参考回答**　系统指令包含固定行为规则，技能先提供目录描述，命中后才读取必要步骤。MCP 客户端拉取授权工具，宿主转换成模型接口的工具定义。用户输入和工具结果分别保留角色，避免把外部内容当成可信指令。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

<a name="hard"></a>

## 困难 · 2 题

### 699　如何把用户说的“AI 味”变成可评测指标？

**困难 · AI 参考回答**　从真实差评中提炼可标注的现象，例如重复题意、套话开头和无依据的总结。让评审盲选同题两版并随机交换顺序，统计偏好胜率、标注一致性和事实错误率，避免靠禁词表刷分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[FastChat · 单答评分与成对比较](https://github.com/lm-sys/FastChat/blob/main/fastchat/llm_judge/common.py)
- 论文与评测　[MT-Bench · 模型裁判与位置、冗长、自我偏好](https://arxiv.org/html/2306.05685v1)（正文选读）论文实测位置偏好、冗长偏好及自我偏好，建议用人工样本校准。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 755　Prompt 自进化适合解决什么问题？

**困难 · AI 参考回答**　从重复失败样本归纳提示缺陷，生成候选后在独立集比较收益和回退，保留版本与回滚路径。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示优化](https://developers.openai.com/api/docs/guides/prompt-optimizer/)
- 开源实现　[DSPy 优化实现](https://github.com/stanfordnlp/dspy/blob/main/dspy/teleprompt/mipro_optimizer_v2.py)
- 论文与评测　[DSPy](https://arxiv.org/abs/2310.03714)（摘要）基于指标优化语言模型管线。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)
