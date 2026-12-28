# Harness 与 AI 编程 · 59 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 14 题](#easy) → [中等 · 31 题](#medium) → [困难 · 14 题](#hard)

<a name="easy"></a>

## 简单 · 14 题

### 061　Harness 和 LangChain 的区别是什么？

**简单 · AI 参考回答**　**Harness 是让模型能执行任务并检查结果的运行环境，LangChain 是搭建这套环境可用的框架之一。**

例如一个编程 Agent 需要读文件、改代码、跑测试，并在失败时把报错交回模型。你可以用 LangChain 组织调用，也可以自己写循环。换掉框架，权限控制、停止条件和测试验收这些责任仍然在。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic 长任务](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

### 065　团队使用不同 Coding Agent，如何统一开发规范？

**简单 · AI 参考回答**　**跨工具统一开发规范，靠的是共享规则和同一套自动验收。**

维护一份版本化团队规则，按不同助手的指令加载方式生成对应入口。用同一个小改动检查各工具能否找到命令和目录限制。格式、测试和依赖边界由 CI 再验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Codex 项目指令](https://developers.openai.com/codex/guides/agents-md/)
- 开源实现　[Pi Session](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/src/core/agent-session.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

### 068　用 AI 开发一个需求的完整流程是什么？

**简单 · AI 参考回答**　**我会先把需求变成可验证的行为，再让 AI 小步实现，最后用测试和代码审查决定能否交付。**

比如增加订单取消功能，先写出未发货可取消、已发货要拒绝、重复点击只生效一次三种用例。让助手顺着现有调用链修改，每一步跑相关测试，提交前检查权限、数据变更和回滚方式。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 规格驱动](https://github.com/github/spec-kit/blob/main/spec-driven.md)
- 开源实现　[Spec Kit 模板](https://github.com/github/spec-kit/blob/main/templates/spec-template.md)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

### 145　规格驱动开发 SDD 有哪些收益和风险？

**简单 · AI 参考回答**　**SDD 能让需求偏差更早暴露，也可能让错误规格同时误导代码和测试。**

先写可验收规格，再生成实现与测试。能减少需求歧义，但规格过时或写错也会系统性放大错误。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 规格驱动](https://github.com/github/spec-kit/blob/main/spec-driven.md)
- 开源实现　[Spec Kit 模板](https://github.com/github/spec-kit/blob/main/templates/spec-template.md)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 316　Claude Code、OpenCode 这类编码助手如何执行一个任务？

**简单 · AI 参考回答**　**编码助手通过反复读取项目、修改文件和运行验证，让下一次修改建立在真实反馈上。**

以 Claude Code 为例，先按项目指令读取相关文件，再提出编辑或运行命令的工具调用。宿主校验权限、执行并回传结果，模型据此继续修改或停止。其他助手的默认授权模式要按版本核对。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code](https://code.claude.com/docs/en/how-claude-code-works)
- 开源实现　[Pi Session](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/src/core/agent-session.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

### 317　日常编码经验怎么沉淀成可复用 Skill？

**简单 · AI 参考回答**　**把反复奏效的判断、操作和验收方法写成可独立复用的任务说明。**

找出重复且有明确验收条件的操作，写出适用范围、步骤和检查命令，用新仓库验证迁移性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

### 338　Harness 和 Orchestrator 的边界在哪里？

**简单 · AI 参考回答**　**Orchestrator 管理任务之间的调度，Harness 管理模型执行任务所需的环境、反馈和约束。**

编排器决定任务和节点调度，Harness 还包括环境、工具约束、反馈和测试，前者可以是后者的一部分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic 长任务](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 339　不依赖开源框架，自建 Agent 要实现哪些模块？

**简单 · AI 参考回答**　**最小实现要能组织上下文、调用模型、执行工具、回填结果，并在明确条件下停止。**

至少需要模型适配、上下文、执行循环、工具契约、状态和停止条件。生产场景还要加追踪与恢复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic 长任务](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 615　读取 10MB 文件怎样避免撑爆上下文？

**简单 · AI 参考回答**　先识别结构、搜索关键词，再按字节或行号分页。返回范围、截断标记和继续读取的位置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 上下文压缩、即时检索与笔记](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- 开源实现　[Qwen Code 读取](https://github.com/QwenLM/qwen-code/blob/main/packages/core/src/tools/read-file.ts)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

### 649　代码生成平台为什么需要 RAG？

**简单 · AI 参考回答**　按任务检索项目组件、设计规范与当前版本的用法，避免生成不存在的接口，再以构建和组件测试验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 675　Spec 文档里哪些内容最值得保留？

**简单 · AI 参考回答**　优先记录需求边界、输入输出、不变量、异常行为与验收示例，避免把可自由选择的实现细节写死。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 规格驱动](https://github.com/github/spec-kit/blob/main/spec-driven.md)
- 开源实现　[Spec Kit 模板](https://github.com/github/spec-kit/blob/main/templates/spec-template.md)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-second-2942723/)

### 754　竞争对手能复制 Skill 文件，平台还剩什么优势？

**简单 · AI 参考回答**　看私有数据接入、权限治理、真实任务回归集和持续修复能力，用同一 Skill 跨环境的完成率验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 宿主集成](https://agentskills.io/integrate-skills)
- 开源实现　[Agent Skills · 参考校验器](https://github.com/agentskills/agentskills/blob/main/skills-ref/src/skills_ref/validator.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

### 763　规格驱动开发中，AI 编程的时间容易损失在哪？

**简单 · AI 参考回答**　规格反复同步、生成范围过大和评审返工都会耗时。用小任务、可执行验收和增量差异降低成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

### 983　项目级指令文件中应该长期保存哪些信息？

**简单 · AI 参考回答**　记录构建测试命令、目录边界、编码约定和禁改项。临时任务、凭据和容易过期的状态另行管理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Codex 项目指令](https://developers.openai.com/codex/guides/agents-md/)
- 开源实现　[Pi Session](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/src/core/agent-session.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

<a name="medium"></a>

## 中等 · 31 题

### 062　举一个 Harness 设计不当导致的问题，如何排查？

**中等 · AI 参考回答**　可用测试在错误目录运行作例子。核对工作目录、命令和实际执行的用例数，再固定项目根目录，零用例时阻止通过。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932016298563809280?sourceSSR=post)

### 063　不同运行时的事件格式怎么适配？

**中等 · AI 参考回答**　先定义任务、步骤、工具调用三层标识，再映射各运行时的增量、快照、完成和错误事件。全量快照要替换已有内容，增量才追加。保留脱敏事件样本做回放，检查重复和乱序。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain 流式事件](https://docs.langchain.com/oss/python/langchain/streaming)
- 开源实现　[OpenAI 流式拼接](https://github.com/openai/openai-python/blob/main/src/openai/lib/streaming/chat/_completions.py)
- 论文与评测　[AutoGen · 基于对话的协作](https://arxiv.org/html/2308.08155v2)（正文选读）智能体之间通过消息和控制逻辑协作，需要规定接收者和终止条件。
- 国内开发实践　[字节 Eino · 图工具、流式处理与中断恢复](https://github.com/cloudwego/eino/blob/main/README.zh_CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 064　除了事件，适配不同 Agent Runtime 还要处理什么？

**中等 · AI 参考回答**　统一任务启动、暂停、恢复、取消、工具权限与状态存储。列出各后端的能力差异，缺少必要能力时明确拒绝。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 线程、检查点与恢复](https://docs.langchain.com/oss/python/langgraph/persistence)
- 开源实现　[LangGraph · PregelLoop 的 pending writes](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_loop.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 066　如何评价 Agent 生成的代码质量？

**中等 · AI 参考回答**　先用独立于生成过程的测试验证需求，再检查回归、越权和无关改动。用相同仓库快照对比任务通过率与人工返工时间，防止改弱测试也被算作成功。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

### 067　拿到线上报错日志，代码问答 Agent 能定位 Bug 吗？

**中等 · AI 参考回答**　先匹配发布版本和调用栈，再检索关联代码与变更。用最小复现验证假设，证据不足时只给候选位置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 历史](https://git-scm.com/docs/git-log)
- 开源实现　[Git grep](https://github.com/git/git/blob/master/builtin/grep.c)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

### 069　你和 AI 一起做方案，容易漏掉哪些资深工程师会关注的问题？

**中等 · AI 参考回答**　常见遗漏是历史数据迁移、兼容旧客户端、容量峰值与失败回滚。结合真实项目说明评审发现了什么、后来补了什么。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 规格驱动](https://github.com/github/spec-kit/blob/main/spec-driven.md)
- 开源实现　[Spec Kit 模板](https://github.com/github/spec-kit/blob/main/templates/spec-template.md)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

### 146　怎样保证生成代码长期可维护？

**中等 · AI 参考回答**　让变更遵守现有模块边界，限制无关改动。评审接口、依赖和复杂度，并跟踪返工率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 代码评审](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
- 开源实现　[Git 应用补丁](https://github.com/git/git/blob/master/apply.c)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

### 229　如何防止 AI 生成的代码直接污染主分支？

**中等 · AI 参考回答**　独立分支提交最小改动，要求自动检查和人工评审通过，保护主分支并准备回滚。还要限制自动化令牌的合并权限，检查它能否绕过分支保护。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 分支保护](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 283　自动修复线上 Bug，测试通过后还需要什么？

**中等 · AI 参考回答**　复现、修改、回归后还需代码评审、风险检查、灰度发布及线上观测，异常时回滚。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 灰度发布与回滚](https://sre.google/workbook/canarying-releases/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 346　如果要改进 Codex 这类助手，怎样确定优先级？

**中等 · AI 参考回答**　按失败轨迹区分定位错误、改动不完整和测试缺失，优先修影响面大且能用独立测试验证的问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 347　已有成熟编码助手，什么情况下还值得自研？

**中等 · AI 参考回答**　当合规、专有工具或部署约束无法通过扩展满足时，比较自研和二次开发的持续成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 349　怎样降低编码助手虚构 API 的风险？

**中等 · AI 参考回答**　先查当前依赖版本和实际符号定义，再做类型检查、构建和针对性测试，缺少依据时禁止假定接口存在。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[VS Code 符号与引用](https://code.visualstudio.com/api/language-extensions/programmatic-language-features)
- 开源实现　[VS Code 符号查找](https://github.com/microsoft/vscode/blob/main/src/vs/editor/contrib/gotoSymbol/browser/goToSymbol.ts)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 514　让 AI 写完代码再用 AI 审查，会漏什么？

**中等 · AI 参考回答**　相同上下文可能重复错误假设。让审查环节独立读取需求、检查差异，并以外部测试验证。例如实现和审查都默认金额单位是元，外部按分计价的契约测试才会暴露偏差。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-agent-development-2930700/)

### 550　如何让 Code Wiki 中的隐性知识服务于规格驱动开发？

**中等 · AI 参考回答**　把关键约束、调用链和历史决策关联到源文件与版本，在规格中引用这些约束并转为验收测试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git diff](https://git-scm.com/docs/git-diff)
- 开源实现　[Git grep](https://github.com/git/git/blob/master/builtin/grep.c)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

### 586　已有需求文档，如何限制 AI 只改指定模块？

**中等 · AI 参考回答**　指定允许修改的目录和接口，在独立工作区限制写入。交付前核对新增、删除、重命名和未跟踪文件，防止只看普通 diff 漏掉越界改动。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 补丁](https://git-scm.com/docs/git-apply)
- 开源实现　[Git 应用补丁](https://github.com/git/git/blob/master/apply.c)
- 论文与评测　[Git 补丁测试](https://github.com/git/git/blob/master/t/t4100-apply-stat.sh)（测试选读）核对补丁影响文件，实际写入还要验证基线和结果。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[新质数数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xinzhi-data-fde-intern-2948632/)

### 587　长任务多次摘要后细节丢失，编程助手如何接续？

**中等 · AI 参考回答**　把验收条件、已改文件、测试结果与待办写成可核查记录。恢复后先读最新差异再执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 消息裁剪与摘要](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- 开源实现　[LangChain · 摘要触发、截断与工具消息配对](https://github.com/langchain-ai/langchain/blob/master/libs/langchain_v1/langchain/agents/middleware/summarization.py)
- 论文与评测　[Lost in the Middle · 证据位置实验](https://arxiv.org/html/2307.03172v1)（正文选读）论文在多文档问答中观察到位置效应，换模型和窗口后需要复测。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[新质数数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xinzhi-data-fde-intern-2948632/)

### 594　Claude Agent SDK 和通用编排框架的取舍是什么？

**中等 · AI 参考回答**　前者复用现成编码工具与执行循环，通用框架便于自定义流程与模型。按控制需求和迁移成本选择。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk)
- 开源实现　[Pi Session](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/src/core/agent-session.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[卓尔摄影 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhuoer-ai-fullstack-957607560478035968/)

### 614　比较编码助手的 read、edit、bash，应该看哪些差异？

**中等 · AI 参考回答**　对比读取粒度、修改前提、命令环境、权限和错误反馈，用相同仓库任务验证实际差异。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code](https://code.claude.com/docs/en/how-claude-code-works)
- 开源实现　[Qwen Code Shell](https://github.com/QwenLM/qwen-code/blob/main/packages/core/src/tools/shell.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

### 617　命令工具怎样适配 Windows、Linux 和 macOS？

**中等 · AI 参考回答**　探测可用解释器和工具，路径、参数、编码按平台封装。优先用跨平台文件 API，分平台跑测试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 子进程](https://docs.python.org/3/library/subprocess.html)
- 开源实现　[Qwen Code Shell](https://github.com/QwenLM/qwen-code/blob/main/packages/core/src/tools/shell.ts)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

### 618　没有 diff 的编辑如何判断原文变了？

**中等 · AI 参考回答**　保存读取时的内容指纹，写入前对当前内容重新计算并比较。它节省快照传输，不能取代原子写入保护。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 补丁](https://git-scm.com/docs/git-apply)
- 开源实现　[Qwen Code 编辑](https://github.com/QwenLM/qwen-code/blob/main/packages/core/src/tools/edit.ts)
- 论文与评测　[Git 补丁测试](https://github.com/git/git/blob/master/t/t4100-apply-stat.sh)（测试选读）核对补丁影响文件，实际写入还要验证基线和结果。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

### 766　代码审查 Skill 的输入输出契约怎么定？

**中等 · AI 参考回答**　输入包括变更范围、仓库版本和规则，输出绑定文件、行号、严重度与证据，无法判断时标注缺失信息。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 宿主集成](https://agentskills.io/integrate-skills)
- 开源实现　[Agent Skills · 参考校验器](https://github.com/agentskills/agentskills/blob/main/skills-ref/src/skills_ref/validator.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

### 835　AI 连续三次修不好一个 Bug，下一步怎么做？

**中等 · AI 参考回答**　暂停自动修改，保留最小复现和失败测试，检查共同错误假设，缩小到首个异常状态再修复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工作流、工具与停止条件](https://www.anthropic.com/engineering/building-effective-agents)
- 开源实现　[LangGraph 0.6.7 · 剩余步数与继续条件](https://github.com/langchain-ai/langgraph/blob/0.6.7/libs/prebuilt/langgraph/prebuilt/chat_agent_executor.py)
- 论文与评测　[Reflexion · 利用反馈改进后续尝试](https://arxiv.org/html/2303.11366v1)（正文选读）研究将失败反馈用于后续尝试，不能保证额外反思总有收益。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

### 836　AI 生成的代码能跑，哪些问题仍要阻止合并？

**中等 · AI 参考回答**　优先查权限绕过、错误吞没、数据不一致和无界资源使用。自动检查配合异常路径测试和人工审查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 分支保护](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

### 837　用 Cursor 处理跨文件改动，怎样减少无关修改？

**中等 · AI 参考回答**　明确目标文件和验收命令，先让它列调用关系和变更计划，按模块审阅差异并运行回归。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 代码评审](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
- 开源实现　[Git 应用补丁](https://github.com/git/git/blob/master/apply.c)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

### 856　忽略 token 成本，读大型仓库时 grep 与向量检索各有什么优势？

**中等 · AI 参考回答**　精确符号和错误串适合 grep，概念到实现的定位适合语义搜索，再用引用关系确认影响范围。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git grep](https://git-scm.com/docs/git-grep)
- 开源实现　[Git grep](https://github.com/git/git/blob/master/builtin/grep.c)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-first-round-2929899/)

### 871　怎样让 Skill 从实际使用反馈中持续更新？

**中等 · AI 参考回答**　汇集失败案例，归纳触发条件和操作变更，独立回归后版本化发布，保留旧版以便回滚。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 宿主集成](https://agentskills.io/integrate-skills)
- 开源实现　[Agent Skills · 参考校验器](https://github.com/agentskills/agentskills/blob/main/skills-ref/src/skills_ref/validator.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-938914958287306752/)

### 873　代码审查 Agent 如何避免每次全仓逐行扫描？

**中等 · AI 参考回答**　先查 diff，再沿调用关系扩到受影响的接口和测试，对高风险模块追加专项检查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[GitHub 代码评审](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)
- 开源实现　[Git 应用补丁](https://github.com/git/git/blob/master/apply.c)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

### 890　团队里 Skill 越积越多，如何治理重复能力？

**中等 · AI 参考回答**　登记负责人、版本和触发示例，按用途聚类，结合调用与误触发数据合并同类项，废弃前通知依赖方。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

### 891　如何把随人员离职流失的经验沉淀成部门知识？

**中等 · AI 参考回答**　从工单和复盘提取适用条件、处理步骤与反例，绑定责任人和复审时间，让真实任务反馈推动修订。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

### 913　AI 接手历史代码如何发现隐含约束？

**中等 · AI 参考回答**　沿调用链读测试、变更记录和异常分支，把推断出的约束先写成特征测试再动代码。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 历史](https://git-scm.com/docs/git-log)
- 开源实现　[Git grep](https://github.com/git/git/blob/master/builtin/grep.c)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

### 914　保险规则配置怎样封装成可复用 Skill？

**中等 · AI 参考回答**　定义险种和生效范围，读取版本化规则，生成配置差异并校验互斥条件，审批后发布。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

<a name="hard"></a>

## 困难 · 14 题

### 070　同一模型在不同编程工具里，怎样对比效果？

**困难 · AI 参考回答**　比较实际输入文件、系统指令、检索范围、工具权限和重试预算。用同一仓库快照与验收测试复跑，才能区分工具差异和随机波动。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

### 202　从零设计 AI IDE 会先搭哪些模块？

**困难 · AI 参考回答**　编辑器接入代码索引和上下文选择，模型生成补丁，隔离执行测试，用户审查变更并可撤销。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[VS Code 符号与引用](https://code.visualstudio.com/api/language-extensions/programmatic-language-features)
- 开源实现　[VS Code 符号查找](https://github.com/microsoft/vscode/blob/main/src/vs/editor/contrib/gotoSymbol/browser/goToSymbol.ts)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 348　Coding Agent 怎样处理长周期复杂重构？

**困难 · AI 参考回答**　先建立可执行的基线测试，按依赖拆成可独立合并的小改动，每步记录差异、验收结果和下一阶段目标。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic 长任务](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- 开源实现　[Codex 补丁](https://github.com/openai/codex/blob/main/codex-rs/apply-patch/src/lib.rs)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 350　一个大重构为什么可能不适合单 Agent？

**困难 · AI 参考回答**　上下文跨度和串行耗时可能过高。只有模块契约清楚且能独立测试时，才值得拆出并行工作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 多智能体研究系统工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
- 开源实现　[LangGraph Supervisor · 子任务调度和输出模式](https://github.com/langchain-ai/langgraph-supervisor-py/blob/main/langgraph_supervisor/supervisor.py)
- 论文与评测　[Multi-Agent Design · 提示与协作拓扑](https://arxiv.org/html/2502.02533v1)（正文选读）研究同时考察提示与拓扑，比较分工方式时应控制其他配置。
- 国内开发实践　[字节 DeerFlow · 子任务快照、工具限制与历史](https://github.com/bytedance/deer-flow/blob/main/docs/guide/subagents.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

### 616　用户与 Agent 同时修改文件，edit 怎么避免覆盖？

**困难 · AI 参考回答**　读取时保存基线和版本，提交时用编辑器版本检查或受保护的比较写入。若用户已修改，基于基线、用户现状和模型结果三方合并。原子替换文件本身仍可能覆盖并发改动。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 补丁](https://git-scm.com/docs/git-apply)
- 开源实现　[Qwen Code 编辑](https://github.com/QwenLM/qwen-code/blob/main/packages/core/src/tools/edit.ts)
- 论文与评测　[Git 补丁测试](https://github.com/git/git/blob/master/t/t4100-apply-stat.sh)（测试选读）核对补丁影响文件，实际写入还要验证基线和结果。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

### 619　一夜评完 5000 个 Harness 任务，怎样安排？

**困难 · AI 参考回答**　假设一夜为 8 小时，单题平均占用执行槽 6 分钟，理论平均需 5000×6÷480≈63 个槽。再按长尾、冷启动和配额留余量。每题固化仓库版本和结果，基础设施失败单列重试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes 资源](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)
- 开源实现　[K8s 资源调度](https://github.com/kubernetes/kubernetes/blob/master/pkg/scheduler/framework/plugins/noderesources/fit.go)
- 论文与评测　[Borg · 集群调度与资源利用](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/)（摘要）研究讨论准入控制和资源调度，智能体服务还需按实际负载设预算。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

### 620　沙箱放到远程后，为什么不把整个 Agent Loop 迁过去？

**困难 · AI 参考回答**　交互和本地权限留在客户端利于控制，远端适合隔离重任务。若频繁跨网调用，整环远置可能更合适。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code 沙箱](https://www.anthropic.com/engineering/claude-code-sandboxing)
- 开源实现　[OpenSandbox K8s](https://github.com/alibaba/OpenSandbox/blob/main/server/opensandbox_server/services/k8s/kubernetes_service.py)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

### 832　自建 Harness 与托管 Agent 服务怎样比较？

**困难 · AI 参考回答**　列出工具接入、执行隔离、轨迹导出和恢复需求，再比较开发周期、运维投入与迁移成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-agent-development-944882264687534080/)

### 872　Codebase Memory 如何初始化并随仓库更新？

**困难 · AI 参考回答**　首次索引模块、符号和依赖，绑定提交号。后续按 diff 更新受影响文件和引用，删除过期记录。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git diff](https://git-scm.com/docs/git-diff)
- 开源实现　[Git grep](https://github.com/git/git/blob/master/builtin/grep.c)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

### 874　代码生成时如何让多个 Agent 相互验证？

**困难 · AI 参考回答**　独立按需求生成验收用例，开发者提交补丁，审查者检查边界，最后在隔离环境运行测试并记录证据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

### 912　用户手动改过生成代码，下一轮如何避免覆盖？

**困难 · AI 参考回答**　保存生成基线，读取工作区现状，基于三方差异应用补丁，冲突处展示用户改动并等待选择。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 补丁](https://git-scm.com/docs/git-apply)
- 开源实现　[Git 应用补丁](https://github.com/git/git/blob/master/apply.c)
- 论文与评测　[Git 补丁测试](https://github.com/git/git/blob/master/t/t4100-apply-stat.sh)（测试选读）核对补丁影响文件，实际写入还要验证基线和结果。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

### 982　代码仓库建立符号图能补上哪些向量检索盲点？

**困难 · AI 参考回答**　接口实现、跨文件引用和注册关系未必有相似文本，从目标符号沿定义、调用和实现边扩展可补齐依赖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[VS Code 符号与引用](https://code.visualstudio.com/api/language-extensions/programmatic-language-features)
- 开源实现　[VS Code 符号查找](https://github.com/microsoft/vscode/blob/main/src/vs/editor/contrib/gotoSymbol/browser/goToSymbol.ts)
- 论文与评测　[RepoCoder](https://arxiv.org/abs/2303.12570)（摘要）结合迭代检索与跨文件代码生成。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

### 984　怎样确认代码智能体没有靠削弱测试来通过验收？

**困难 · AI 参考回答**　固定修复前的仓库快照和验收集，在隔离环境只应用业务补丁。先确认旧版本能复现缺陷，新版本能通过同一测试，再跑既有回归与隐藏用例。单独检查跳过标记、断言和测试配置变化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

### 985　多文件补丁如何避免只改成功一半？

**困难 · AI 参考回答**　在独立工作区应用全部变更，核对基线并运行验证，通过后以单次提交交付，失败时丢弃临时变更。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 补丁](https://git-scm.com/docs/git-apply)
- 开源实现　[Git 应用补丁](https://github.com/git/git/blob/master/apply.c)
- 论文与评测　[Git 补丁测试](https://github.com/git/git/blob/master/t/t4100-apply-stat.sh)（测试选读）核对补丁影响文件，实际写入还要验证基线和结果。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)
