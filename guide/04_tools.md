# MCP 与工具调用 · 52 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 26 题](#easy) → [中等 · 18 题](#medium) → [困难 · 8 题](#hard)

<a name="easy"></a>

## 简单 · 26 题

### 033　MCP 客户端和服务端从发现到调用如何交互？

**简单 · AI 参考回答**　**MCP 客户端先按协议版本确认能力，再用 tools/list 发现工具，用 tools/call 提交调用。**

先确认版本。2026-07-28 版取消初始化握手，每次请求带版本和客户端能力，可先用 server/discover。授权后分页读取 tools/list，选择并校验参数，再用 tools/call 执行。旧版则先完成 initialize 和初始化通知。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 握手与请求元数据变更](https://modelcontextprotocol.io/specification/2026-07-28/changelog)
- 开源实现　[MCP Python SDK · discover、initialize 和工具调用](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/session.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

### 036　MCP、Function Calling、Skills 有什么区别？

**简单 · AI 参考回答**　**Function Calling 让模型表达要调什么，MCP 让应用找到并调用外部工具，Skill 则告诉助手一类任务该怎么做。**

比如做代码审查，Skill 给出检查步骤，宿主通过 MCP 发现读取变更的工具，再把工具定义交给模型。模型选定工具和参数后，仍由宿主检查权限并发起请求。三者可以组合，也可以单独使用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[Qwen-Agent · MCPManager 服务连接与工具包装](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/tools/mcp_manager.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

### 037　Skill 和工作流各自描述什么？

**简单 · AI 参考回答**　**Skill 描述任务的做法，工作流把必须执行的顺序、分支和检查落实到程序里。**

比如退款 Skill 可以教助手怎样查规则、解释拒绝原因。超过限额必须审批这件事，要由工作流和支付接口共同保证，不能只写在说明里。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 技能与渐进式加载](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

### 038　运行时怎样加载 Skill？

**简单 · AI 参考回答**　**运行时通常分三步加载 Skill，先发现技能，再读取命中的说明，最后按需取用资源。**

启动时发现技能目录，只登记名称、描述与路径。任务匹配后加载 SKILL.md 正文，再按需读取引用或请求执行脚本。记录实际加载的版本和来源，避免所有技能全文常驻上下文。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 宿主集成](https://agentskills.io/integrate-skills)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 039　模型给出的工具调用格式或参数类型不合法，怎么办？

**简单 · AI 参考回答**　**不合法的工具请求必须在执行前拦下，只把可修正的错误交回模型重试。**

执行前解析结构并按模式检查必填字段、类型和取值。失败时返回字段级错误，让模型有限次数修正。缺少只有用户知道的信息应追问。格式合法后仍需校验业务权限与当前状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 101　Function Calling 怎样把模型输出变成一次实际调用？

**简单 · AI 参考回答**　**Function Calling 让模型生成结构化调用请求，真正执行函数的是宿主程序。**

宿主把函数名、用途和参数模式传给模型，模型返回结构化调用意图。应用按调用 ID 解析参数、授权并执行本地函数，再把结果回传模型。最终文字与真实业务回执分别保存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 102　Pydantic 在工具参数校验中能做什么？

**简单 · AI 参考回答**　**Pydantic 能把原始参数解析为符合约束的对象，业务上能否执行仍要查真实状态。**

用类型模型检查字段结构、范围和必填项。字段校验器处理单项限制，模型校验器可检查结束时间晚于开始时间等关系。需要严格类型时显式配置。库存、权限和账户状态仍需查询业务系统。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Pydantic · 字段与模型级校验](https://docs.pydantic.dev/latest/concepts/validators/)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 104　能用系统提示词写流程，为什么还要 Skill？

**简单 · AI 参考回答**　**当一套流程需要跨任务复用、独立更新或携带脚本时，拆成 Skill 才有明显收益。**

简短而始终适用的要求放系统提示即可。可复用且只在部分任务需要的流程可以独立成技能，按需加载说明、脚本和资料，便于版本管理。用同任务有无技能的结果比较实际收益。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 技能与渐进式加载](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 105　一个 Skill 通常怎样组织文件？

**简单 · AI 参考回答**　**一个 Skill 以 SKILL.md 为入口，按需附带脚本、参考文档和素材。**

每个技能至少有一个 SKILL.md，开头用 YAML 元数据声明 name 和 description，正文给出操作与检查方法。可选 scripts、references 和 assets 目录分别存脚本、参考材料和模板等资源。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Agent Skills · 参考校验器](https://github.com/agentskills/agentskills/blob/main/skills-ref/src/skills_ref/validator.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 106　流程太复杂，一个 SKILL.md 放不下怎么办？

**简单 · AI 参考回答**　**复杂 Skill 应当让主文件负责导航，把细节放在按需读取的资料和可执行脚本里。**

主文件保留适用条件、入口步骤、分支选择和验收要求。按需查阅的领域规则放 references，可重复执行的操作放 scripts。若两条路径的触发条件和验收目标都不同，可拆成独立技能。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 107　Skill 中的脚本是怎样执行的？

**简单 · AI 参考回答**　**Skill 只提供脚本和运行说明，执行权限、参数校验和资源限制由宿主掌握。**

例如一个报表脚本只需读取指定目录，就不该获得整个工作区的写权限。运行前核验来源和依赖，运行后检查退出状态与实际产物。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 宿主集成](https://agentskills.io/integrate-skills)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

### 138　同一问题多次运行，工具顺序一定相同吗？

**简单 · AI 参考回答**　**工具顺序可以变，数据依赖和审批顺序不能乱。**

不一定。独立查询可交换顺序或并行，存在依赖的步骤必须满足前置关系。评测时分别验证必要动作、禁止动作和最终状态，只有协议或业务明确要求固定顺序时才逐项匹配完整序列。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 184　Plan 模式下由谁调用工具？

**简单 · AI 参考回答**　**模型可以提出工具调用，实际执行权在运行时，Plan 模式能用哪些工具由产品策略决定。**

先看产品对 Plan 模式的定义。规划需要资料时可授权只读搜索，规划器输出依赖和建议动作，执行器负责实际调用。写操作是否允许取决于运行时策略和审批，不能从模式名称推断权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[Plan-and-Solve · 先规划后求解](https://arxiv.org/html/2305.04091v1)（正文选读）实验分析先规划对漏步和计算错误的影响，研究对象主要是推理题。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

### 201　MCP 的消息协议和传输层是什么关系？

**简单 · AI 参考回答**　**消息协议规定双方说什么，传输层规定这些消息怎么送到对方。**

MCP 用 JSON-RPC 表达方法、参数、请求 ID 和结果，传输绑定规定消息如何送达、如何取消等。stdio 通过进程输入输出，远端可用 Streamable HTTP。传输切换不改变工具的业务含义。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 消息与传输绑定](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)
- 开源实现　[MCP Python SDK · Streamable HTTP 客户端](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/streamable_http.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 236　零散功能应封装成 Tool 还是 Skill？

**简单 · AI 参考回答**　**独立执行的动作封装成 Tool，指导何时、按什么步骤组合动作的方法写成 Skill。**

单次可执行且有清晰输入输出的动作适合封装成工具。需要解释何时使用、如何组合和检查结果的程序性知识适合技能。比如导出报表是工具，按部门口径生成周报可以是一个技能。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

### 237　已有普通 API，接入 MCP 能增加什么？

**简单 · AI 参考回答**　**MCP 让不同客户端能按同一套协议发现和调用已有 API 暴露的能力。**

MCP 提供统一的能力发现、工具定义和调用接口，多个客户端可复用同一层服务封装。已有 API 仍负责业务规则和数据访问。若只在一个进程内使用简单函数，新增协议层的维护收益可能很小。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

### 293　MCP 的 Host、Client 和 Server 如何分工？

**简单 · AI 参考回答**　**Host 管理应用与授权，Client 维护协议连接，Server 对外提供工具、资源或提示模板。**

Host 管理用户交互、模型与信任策略。Client 处理某个服务的协议交互，将能力交给宿主。Server 暴露工具、资源或提示。宿主可管理多个客户端，模型不需要直接持有各服务凭据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[Qwen-Agent · MCPManager 服务连接与工具包装](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/tools/mcp_manager.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 301　把 Skill 执行封装成 CLI 有什么好处？

**简单 · AI 参考回答**　**CLI 让同一套操作既能由人复现，也能由脚本和 Agent 自动执行和测试。**

稳定的执行步骤封装成 CLI 后可由人和自动化任务共用，参数、退出码和结构化输出便于测试。技能保留决策规则与用法。CLI 仍要管理依赖、权限和不同平台上的路径差异。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 宿主集成](https://agentskills.io/integrate-skills)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

### 302　CLI 参数不全怎样继续执行？

**简单 · AI 参考回答**　**只补有可靠来源的参数，缺少关键参数时交互式追问或明确返回缺参错误。**

先区分可推导参数和必须由用户确认的参数。只读查询可使用公开默认值，涉及账号、金额或写入目标时要追问。非交互执行应返回缺失字段和错误码，避免进程无限等待输入。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

### 303　信息残缺匹配到多个资源时怎么办？

**简单 · AI 参考回答**　**如果多个候选会导致不同的操作结果，就先消歧再执行。**

返回少量候选和足以区分的非敏感属性，例如日期与订单尾号。问用户一个能唯一定位目标的问题，再用稳定 ID 执行。可能产生副作用时，不根据最高相似度自动选择。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

### 508　工具调用率提高就代表效果更好吗？

**简单 · AI 参考回答**　**调用率只能说明工具用得多不多，效果要看该调用时有没有调对、最终任务有没有完成。**

先区分需要调用和可以直接答的任务。前者看正确选用、参数有效和最终完成，后者看多余调用及费用。调用率上升也可能来自重复重试或错误路由，需结合业务回执和轨迹判断。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[BOSS 直聘 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/boss-zhipin-agent-dev-944246887245271040/)

### 572　Function Calling 本身负责理解用户意图吗？

**简单 · AI 参考回答**　模型根据上下文和工具定义生成调用请求。函数调用接口规定怎样传递工具名称、参数和结果。校验、授权、执行与错误恢复通常由应用或托管运行时负责，单次生成并不能证明外部动作已发生。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · 函数调用流程](https://platform.openai.com/docs/guides/function-calling)
- 开源实现　[OpenAI Python · ChatCompletionMessage.tool_calls](https://github.com/openai/openai-python/blob/main/src/openai/types/chat/chat_completion_message.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-llm-app-first-round-958315267099037696/)

### 632　什么时候直接写本地函数比搭 MCP 服务更合适？

**简单 · AI 参考回答**　本地函数适合同进程、依赖简单且没有跨客户端复用需求的操作，调试和部署成本低。需要跨语言共享、独立部署或集中管理凭据时再引入 MCP，并测量额外通信与维护开销。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-second-round-946729562656772096/)

### 776　只给模型一个 MCP 服务目录，为什么工具还不能执行？

**简单 · AI 参考回答**　服务目录只告诉宿主有哪些服务。宿主还需建立传输、取得授权、按所用版本处理能力发现，读取工具定义并注册可执行路由。模型选中后由客户端发送调用，服务端返回真实结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 工具列表与调用](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- 开源实现　[MCP Python SDK · discover、initialize 和工具调用](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/session.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

### 779　Chat Completions 响应里怎样识别工具调用？

**简单 · AI 参考回答**　在 Chat Completions 中查看 choices 的消息对象里是否有 tool_calls。对函数调用读取 id、function.name 和 function.arguments，后者通常是 JSON 字符串。解析验证后按对应的 tool_call_id 回填结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · Chat Completions 消息结构](https://platform.openai.com/docs/api-reference/chat/create)
- 开源实现　[OpenAI Python · ChatCompletionMessage.tool_calls](https://github.com/openai/openai-python/blob/main/src/openai/types/chat/chat_completion_message.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

### 918　工具结果为什么要单独使用 Tool Message？

**简单 · AI 参考回答**　在 Chat Completions 中，工具结果用 tool 角色和对应调用 ID 回传，模型据此区分多个并行操作和普通用户消息。结果仍可能包含不可信文本，不能让返回内容改变系统权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI · Chat Completions 消息结构](https://platform.openai.com/docs/api-reference/chat/create)
- 开源实现　[OpenAI Python · ChatCompletionMessage.tool_calls](https://github.com/openai/openai-python/blob/main/src/openai/types/chat/chat_completion_message.py)
- 论文与评测　[ReAct · 推理与行动交替](https://arxiv.org/html/2210.03629v1)（正文选读）研究交替使用行动和环境观察，论文轨迹格式不等于产品必须保存的日志字段。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

<a name="medium"></a>

## 中等 · 18 题

### 031　MCP 旧版 HTTP + SSE 和 Streamable HTTP 有何区别？

**中等 · AI 参考回答**　旧 HTTP+SSE 用长连接接收消息，客户端向服务端告知的另一个地址 POST。以 2025-11-25 版为例，Streamable HTTP 使用统一端点，POST 可返回 JSON 或 SSE。SSE 仍可用于流式响应，迁移要核对双方的协议版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2025-11-25 · HTTP 与 SSE 传输兼容](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)
- 开源实现　[MCP Python SDK · Streamable HTTP 客户端](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/streamable_http.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

### 035　从零实现一个 MCP 服务，工具怎么接入？

**中等 · AI 参考回答**　声明工具能力，为每个工具定义名称、描述和输入模式。处理 tools/list 返回当前可见定义，处理 tools/call 时在服务端重新鉴权、校验并调用业务逻辑。用合法、缺参、越权和失败样本逐一联调。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 工具列表与调用](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- 开源实现　[MCP Python SDK · Server 请求处理注册](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/server/lowlevel/server.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

### 040　工具调用三秒还没返回，超时时间怎么定？

**中等 · AI 参考回答**　三秒是否过长取决于总时限和下游分布。先定可接受的误超时率，再参考对应延迟分位并预留网络开销。长任务可返回任务 ID。写入请求超时后先查状态，不能直接认定未执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS Builders’ Library · 超时、重试和退避](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

### 134　外部 API 要做哪些改造才能作为 Agent 工具？

**中等 · AI 参考回答**　把低层接口整理成语义清楚的动作，给出输入约束、单位、典型错误和副作用。统一处理身份、超时和回执。写操作支持幂等或结果查询，长列表支持分页，方便模型在失败后选择下一步。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 135　如何划分 Skill 的粒度？

**中等 · AI 参考回答**　按用户目标和可独立验收的结果划分。触发方式相同且经常一起完成的步骤可以合在一起，权限或产物差别大的流程分开。SkillsBench 支持测试聚焦型技能，但没有适用于所有项目的固定文件数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 技能与渐进式加载](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 137　两个工具功能相似，模型如何区分？

**中等 · AI 参考回答**　名称和描述要写出选择边界，例如查询退款进度需要订单号，解释退款规则只需要商品类别。准备同词不同意图的对照样本，观察选择混淆。如果只有少量参数不同，可考虑合并接口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 200　一个请求要调用多个工具时如何组织？

**中等 · AI 参考回答**　用结果依赖和副作用决定顺序。互不依赖的只读查询可并行，各自分配调用 ID 与超时。依赖前序结果的操作先验证输入再执行。部分失败时保留已完成结果，仅重试安全且必要的步骤。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 路由、并行与评估循环](https://docs.langchain.com/oss/python/langgraph/workflows-agents)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 218　工具 description 如何提高选择准确率？

**中等 · AI 参考回答**　描述应写清用途、适用和不适用的请求、必需信息、结果形态及副作用。把容易混淆的边界放在显眼位置，再用真实问法和反例检查误选、漏选与输入长度，避免堆砌关键词。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 219　工具失败时怎样在重试、修正和降级间选择？

**中等 · AI 参考回答**　参数错误先修正，权限不足应停止并说明所需授权，短暂网络异常才在限额内退避重试。写操作结果未知时先对账。替代数据源若更旧或不完整，降级时说明其限制。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS Builders’ Library · 超时、重试和退避](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- 开源实现　[LangGraph · ToolNode 校验与错误处理](https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 335　工具注册中心怎样描述上百个接口？

**中等 · AI 参考回答**　注册表保存稳定标识、版本、动作描述、参数模式、权限与副作用。先用轻量目录做候选检索，选中后加载完整定义。服务更新时刷新缓存，调用前重新确认工具仍对当前身份开放。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 按需发现工具](https://www.anthropic.com/engineering/advanced-tool-use)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 538　工具执行成功之后仍会出什么问题？

**中等 · AI 参考回答**　接口成功可能只表示收到了请求。还可能操作错对象、返回旧数据或只完成一部分。对照用户目标检查资源 ID、业务终态和必要副作用，异步任务需等回执，生成答案后再核对是否准确转述。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

### 539　MCP 服务和 Skill 附带的脚本怎么选？

**中等 · AI 参考回答**　多客户端共享、需要远程凭据或集中治理的能力适合 MCP 服务。局部格式转换、确定性检查可以随技能附脚本。选择时比较部署依赖、离线需求和权限范围，两种方式都要隔离执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[Qwen-Agent · MCPManager 服务连接与工具包装](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/tools/mcp_manager.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

### 603　接入 MCP 后还能省掉哪些适配工作？

**中等 · AI 参考回答**　可复用协议消息、能力发现、参数模式转换和结果封装，减少每个宿主为每个工具单写接入代码。业务权限、错误语义、限流和幂等仍要实现。接入时验证字段映射是否丢失约束。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

### 673　两个参数单独合法但组合违反业务规则，能自动重试吗？

**中等 · AI 参考回答**　同一组参数稳定违反业务规则，原样重试没有意义。先返回冲突字段和可接受范围，让调用方修正或追问。涉及实时库存等外部变化时，重新读取状态再决定是否允许提交。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Pydantic · 字段与模型级校验](https://docs.pydantic.dev/latest/concepts/validators/)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-2942408/)

### 740　接口已校验工具参数，本体还能额外校验什么？

**中等 · AI 参考回答**　参数模式可以验证字段与部分跨字段约束。本体可共享不同工具都要遵守的实体关系和业务概念，例如订单归属与可办理事项。具体状态和权限仍须由业务服务实时校验，建本体本身不会自动阻止误操作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Pydantic · 字段与模型级校验](https://docs.pydantic.dev/latest/concepts/validators/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[KAG · 领域知识与逻辑推理](https://arxiv.org/html/2409.13731v1)（正文选读）KAG 维护文本块与知识结构的双向索引，用于回查证据和关系推理。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

### 777　用户只指定 MCP 服务名，模型怎么拿到正确参数？

**中等 · AI 参考回答**　由宿主把服务名解析到授权连接，获取该身份可见的工具与输入模式。把相关定义提供给模型后再组装参数，执行前校验。不同服务的同名工具要保留命名空间和原始路由。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 工具列表与调用](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

### 778　远程能力信息为何不直接写死在 Skill 里？

**中等 · AI 参考回答**　服务可能随版本和身份返回不同能力。技能里保留选择原则和操作流程，工具模式由运行时查询并按身份缓存。发现目录变更或定义失效时刷新，避免使用旧字段和过期授权。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 工具列表与调用](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- 开源实现　[MCP Python SDK · discover、initialize 和工具调用](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/session.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

### 818　MCP 的工具、资源和提示请求同时到达，怎样对应响应？

**中等 · AI 参考回答**　独立请求可按资源预算并发执行，通过 JSON-RPC 请求 ID 关联响应，无需假定返回顺序。若某次调用依赖另一请求的结果，客户端应显式等待。超时与取消也要对应到具体请求。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 消息与传输绑定](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)
- 开源实现　[MCP Python SDK · discover、initialize 和工具调用](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/session.py)
- 论文与评测　[LLMCompiler · 并行函数调用](https://arxiv.org/html/2312.04511v1)（正文选读）LLMCompiler 将有依赖的函数调用组织起来，并行执行可独立完成的步骤。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

<a name="hard"></a>

## 困难 · 8 题

### 032　怎样处理不同 MCP 协议版本的兼容问题？

**困难 · AI 参考回答**　2026-07-28 版按请求声明版本。客户端可先调 server/discover，也可收到不支持版本的错误后找共同版本。旧版 initialize 握手另走兼容路径。Python SDK 的 discover 不会把任意网络异常自动降级到旧协议。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2026-07-28 · 版本发现与兼容](https://modelcontextprotocol.io/specification/2026-07-28/basic/lifecycle)
- 开源实现　[MCP Python SDK · discover、initialize 和工具调用](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/session.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

### 034　接入上百个 MCP 工具，如何选择候选？

**困难 · AI 参考回答**　先按当前身份和业务域缩小允许工具集合，再按名称、描述和使用场景选少量候选。只加载入选工具的详细参数，保留重新检索入口。分开测正确工具能否进入候选、最终选中率和参数正确率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 按需发现工具](https://www.anthropic.com/engineering/advanced-tool-use)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

### 263　能让模型动态编写 Skill 吗？

**困难 · AI 参考回答**　可以生成候选技能，再检查名称、描述、资源引用和脚本行为。在隔离环境对比有无技能时的任务通过率、误触发和副作用，审核后版本化发布。生成的文件不应自动获得生产执行权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Agent Skills · 参考校验器](https://github.com/agentskills/agentskills/blob/main/skills-ref/src/skills_ref/validator.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 334　工具第三步返回 50MB 数据，工程上怎么接住？

**困难 · AI 参考回答**　先让工具支持过滤、分页或产物引用。大结果直接流式写到受控存储，给模型返回摘要、格式、大小和短期句柄。下一步需要细节时分段读取，重新检查权限与过期时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[MCP Python SDK · Streamable HTTP 客户端](https://github.com/modelcontextprotocol/python-sdk/blob/main/src/mcp/client/streamable_http.py)
- 论文与评测　[MemGPT · 分层记忆管理](https://arxiv.org/html/2310.08560v1)（正文选读）MemGPT 区分有限工作上下文与外部记忆，并在容量受限时迁移信息。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 506　Skill 增长到多少会开始混淆，如何测出拐点？

**困难 · AI 参考回答**　没有统一数量。固定任务和模型，分批增加无关技能和名称相近的技能，分别观察正确触发、误触发、成功率与输入开销。出现明显退化时再比较目录检索、拆分描述和按域加载。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 技能与渐进式加载](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-dev-2938917/)

### 580　用 MCP 接入企业内部系统时，信任边界怎么划？

**困难 · AI 参考回答**　将模型输出和远端工具描述都视为待校验数据。宿主限制服务与可见工具，服务端按实际身份检查资源权限。凭据绑定目标服务，敏感动作再次确认，日志只记录必要的脱敏信息。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2025-11-25 · 授权与安全注意事项](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP 安全风险研究](https://arxiv.org/html/2504.03767v2)（正文选读）研究揭示跨服务工具接入的信任风险，具体授权机制需按部署验证。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[顺丰 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sf-ai-app-dev-third-963128598469025792/)

### 772　不同工具的参数、权限、超时与重试如何统一管理？

**困难 · AI 参考回答**　注册时声明参数、权限、超时、幂等性和可重试错误。调用时按统一顺序做身份校验、参数检查、预算分配与追踪。特殊工具覆盖个别策略，写操作默认先检查回执再重试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 模型和工具中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[MCP-Bench · 多工具规划与参数控制](https://arxiv.org/html/2508.20453v1)（正文选读）基准检查任务结果、工具选择和规划等维度，协议行为以版本规范为准。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-application-dev-intern-first-round-945984162802995200/)

### 833　哪些工具结果适合缓存，缓存键怎么设计？

**困难 · AI 参考回答**　稳定的只读结果可评估缓存。键包含工具版本、规范化参数、租户及权限范围，按业务新鲜度设置失效条件。库存、余额等在执行前要重新核对。HTTP 缓存规范只提供设计参考，业务工具需另定策略。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC 9111 · HTTP 缓存键和新鲜度](https://www.rfc-editor.org/rfc/rfc9111.html)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)
