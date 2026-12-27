# Harness 与 AI 编程 · 59 题

[专题目录](README.md) · [面经来源](sources.md)

## 061　Harness 和 LangChain 的区别是什么？

**AI 参考回答**　LangChain 是可用于构建应用的框架。Harness 指围绕模型搭建的工作环境、约束与验证机制，可用不同框架实现。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 062　举一个 Harness 设计不当导致的问题，如何排查？

**AI 参考回答**　可用测试在错误目录运行作例子。核对工作目录、命令和实际执行的用例数，再固定项目根目录，零用例时阻止通过。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932016298563809280?sourceSSR=post)

## 063　不同运行时的事件格式怎么适配？

**AI 参考回答**　统一任务、步骤、调用 ID 和事件类型，适配层转换各自的增量、完成与错误事件。保留原始事件用于排查。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 064　除了事件，适配不同 Agent Runtime 还要处理什么？

**AI 参考回答**　统一任务启动、暂停、恢复、取消、工具权限与状态存储。列出各后端的能力差异，缺少必要能力时明确拒绝。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 065　团队使用不同 Coding Agent，如何统一开发规范？

**AI 参考回答**　维护一份版本化规则，按工具同步到各自入口。格式、测试和依赖边界交给 CI 检查，避免仅靠模型遵守。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 066　如何评价 Agent 生成的代码质量？

**AI 参考回答**　先用独立于生成过程的测试验证需求，再检查回归、越权和无关改动。用相同仓库快照对比任务通过率与人工返工时间，防止改弱测试也被算作成功。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

## 067　拿到线上报错日志，代码问答 Agent 能定位 Bug 吗？

**AI 参考回答**　先匹配发布版本和调用栈，再检索关联代码与变更。用最小复现验证假设，证据不足时只给候选位置。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 068　用 AI 开发一个需求的完整流程是什么？

**AI 参考回答**　先写清验收条件，让工具读相关代码并提出小步方案。分批修改，每步运行测试，最后人工检查差异和回滚路径。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

## 069　你和 AI 一起做方案，容易漏掉哪些资深工程师会关注的问题？

**AI 参考回答**　常见遗漏是历史数据迁移、兼容旧客户端、容量峰值与失败回滚。结合真实项目说明评审发现了什么、后来补了什么。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

## 070　同一模型在不同编程工具里，怎样对比效果？

**AI 参考回答**　比较实际输入文件、系统指令、检索范围、工具权限和重试预算。用同一仓库快照与验收测试复跑，才能区分工具差异和随机波动。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 145　规格驱动开发 SDD 有哪些收益和风险？

**AI 参考回答**　先写可验收规格，再生成实现与测试。能减少需求歧义，但规格过时或写错也会系统性放大错误。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 146　怎样保证生成代码长期可维护？

**AI 参考回答**　让变更遵守现有模块边界，限制无关改动。评审接口、依赖和复杂度，并跟踪返工率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 202　从零设计 AI IDE 会先搭哪些模块？

**AI 参考回答**　编辑器接入代码索引和上下文选择，模型生成补丁，隔离执行测试，用户审查变更并可撤销。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 229　如何防止 AI 生成的代码直接污染主分支？

**AI 参考回答**　独立分支提交最小改动，要求自动检查和人工评审通过，保护主分支并准备回滚。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 283　自动修复线上 Bug，测试通过后还需要什么？

**AI 参考回答**　复现、修改、回归后还需代码评审、风险检查、灰度发布及线上观测，异常时回滚。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 316　Claude Code、OpenCode 这类编码助手如何执行一个任务？

**AI 参考回答**　应用组装仓库上下文，模型提出读写或测试动作，运行时校验权限再执行，按结果迭代到验收。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

## 317　日常编码经验怎么沉淀成可复用 Skill？

**AI 参考回答**　找出重复且有明确验收条件的操作，写出适用范围、步骤和检查命令，用新仓库验证迁移性。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

## 338　Harness 和 Orchestrator 的边界在哪里？

**AI 参考回答**　编排器决定任务和节点调度，Harness 还包括环境、工具约束、反馈和测试，前者可以是后者的一部分。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 339　不依赖开源框架，自建 Agent 要实现哪些模块？

**AI 参考回答**　至少需要模型适配、上下文、执行循环、工具契约、状态和停止条件。生产场景还要加追踪与恢复。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 346　如果要改进 Codex 这类助手，怎样确定优先级？

**AI 参考回答**　按失败轨迹区分定位错误、改动不完整和测试缺失，优先修影响面大且能用独立测试验证的问题。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 347　已有成熟编码助手，什么情况下还值得自研？

**AI 参考回答**　当合规、专有工具或部署约束无法通过扩展满足时，比较自研和二次开发的持续成本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 348　Coding Agent 怎样处理长周期复杂重构？

**AI 参考回答**　先建立可执行的基线测试，按依赖拆成可独立合并的小改动，每步记录差异、验收结果和下一阶段目标。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 349　怎样降低编码助手虚构 API 的风险？

**AI 参考回答**　先查当前依赖版本和实际符号定义，再做类型检查、构建和针对性测试，缺少依据时禁止假定接口存在。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 350　一个大重构为什么可能不适合单 Agent？

**AI 参考回答**　上下文跨度和串行耗时可能过高。只有模块契约清楚且能独立测试时，才值得拆出并行工作。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 514　让 AI 写完代码再用 AI 审查，会漏什么？

**AI 参考回答**　相同上下文可能重复错误假设。让审查环节独立读取需求、检查差异，并以外部测试验证。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-agent-development-2930700/)

## 550　如何让 Code Wiki 中的隐性知识服务于规格驱动开发？

**AI 参考回答**　把关键约束、调用链和历史决策关联到源文件与版本，在规格中引用这些约束并转为验收测试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

## 586　已有需求文档，如何限制 AI 只改指定模块？

**AI 参考回答**　明确允许修改的文件、接口契约和验收条件。先看计划，再检查差异，越界修改单独审核。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[新质数数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xinzhi-data-fde-intern-2948632/)

## 587　长任务多次摘要后细节丢失，编程助手如何接续？

**AI 参考回答**　把验收条件、已改文件、测试结果与待办写成可核查记录。恢复后先读最新差异再执行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[新质数数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xinzhi-data-fde-intern-2948632/)

## 594　Claude Agent SDK 和通用编排框架的取舍是什么？

**AI 参考回答**　前者复用现成编码工具与执行循环，通用框架便于自定义流程与模型。按控制需求和迁移成本选择。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[卓尔摄影 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhuoer-ai-fullstack-957607560478035968/)

## 614　比较编码助手的 read、edit、bash，应该看哪些差异？

**AI 参考回答**　对比读取粒度、修改前提、命令环境、权限和错误反馈，用相同仓库任务验证实际差异。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

## 615　读取 10MB 文件怎样避免撑爆上下文？

**AI 参考回答**　先识别结构、搜索关键词，再按字节或行号分页。返回范围、截断标记和继续读取的位置。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

## 616　用户与 Agent 同时修改文件，edit 怎么避免覆盖？

**AI 参考回答**　记录读取版本，在原子提交前验证当前版本。冲突时重新读取并做三方合并，不能盲写。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

## 617　命令工具怎样适配 Windows、Linux 和 macOS？

**AI 参考回答**　探测可用解释器和工具，路径、参数、编码按平台封装。优先用跨平台文件 API，分平台跑测试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

## 618　没有 diff 的编辑如何判断原文变了？

**AI 参考回答**　保存读取时的内容指纹，写入前对当前内容重新计算并比较。它节省快照传输，不能取代原子写入保护。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

## 619　一夜评完 5000 个 Harness 任务，怎样安排？

**AI 参考回答**　先用小样本估算耗时与费用，按时限反推并发。分片隔离执行，持久化单题结果，只重跑基础设施故障。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

## 620　沙箱放到远程后，为什么不把整个 Agent Loop 迁过去？

**AI 参考回答**　交互和本地权限留在客户端利于控制，远端适合隔离重任务。若频繁跨网调用，整环远置可能更合适。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-agent-2937696/)

## 649　代码生成平台为什么需要 RAG？

**AI 参考回答**　按任务检索项目组件、设计规范与当前版本的用法，避免生成不存在的接口，再以构建和组件测试验证。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 675　Spec 文档里哪些内容最值得保留？

**AI 参考回答**　优先记录需求边界、输入输出、不变量、异常行为与验收示例，避免把可自由选择的实现细节写死。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-second-2942723/)

## 754　竞争对手能复制 Skill 文件，平台还剩什么优势？

**AI 参考回答**　看私有数据接入、权限治理、真实任务回归集和持续修复能力，用同一 Skill 跨环境的完成率验证。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

## 763　规格驱动开发中，AI 编程的时间容易损失在哪？

**AI 参考回答**　规格反复同步、生成范围过大和评审返工都会耗时。用小任务、可执行验收和增量差异降低成本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

## 766　代码审查 Skill 的输入输出契约怎么定？

**AI 参考回答**　输入包括变更范围、仓库版本和规则，输出绑定文件、行号、严重度与证据，无法判断时标注缺失信息。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

## 832　自建 Harness 与托管 Agent 服务怎样比较？

**AI 参考回答**　列出工具接入、执行隔离、轨迹导出和恢复需求，再比较开发周期、运维投入与迁移成本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-agent-development-944882264687534080/)

## 835　AI 连续三次修不好一个 Bug，下一步怎么做？

**AI 参考回答**　暂停自动修改，保留最小复现和失败测试，检查共同错误假设，缩小到首个异常状态再修复。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 836　AI 生成的代码能跑，哪些问题仍要阻止合并？

**AI 参考回答**　优先查权限绕过、错误吞没、数据不一致和无界资源使用。自动检查配合异常路径测试和人工审查。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 837　用 Cursor 处理跨文件改动，怎样减少无关修改？

**AI 参考回答**　明确目标文件和验收命令，先让它列调用关系和变更计划，按模块审阅差异并运行回归。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 856　忽略 token 成本，读大型仓库时 grep 与向量检索各有什么优势？

**AI 参考回答**　精确符号和错误串适合 grep，概念到实现的定位适合语义搜索，再用引用关系确认影响范围。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-first-round-2929899/)

## 871　怎样让 Skill 从实际使用反馈中持续更新？

**AI 参考回答**　汇集失败案例，归纳触发条件和操作变更，独立回归后版本化发布，保留旧版以便回滚。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-938914958287306752/)

## 872　Codebase Memory 如何初始化并随仓库更新？

**AI 参考回答**　首次索引模块、符号和依赖，绑定提交号。后续按 diff 更新受影响文件和引用，删除过期记录。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

## 873　代码审查 Agent 如何避免每次全仓逐行扫描？

**AI 参考回答**　先查 diff，再沿调用关系扩到受影响的接口和测试，对高风险模块追加专项检查。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

## 874　代码生成时如何让多个 Agent 相互验证？

**AI 参考回答**　独立按需求生成验收用例，开发者提交补丁，审查者检查边界，最后在隔离环境运行测试并记录证据。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

## 890　团队里 Skill 越积越多，如何治理重复能力？

**AI 参考回答**　登记负责人、版本和触发示例，按用途聚类，结合调用与误触发数据合并同类项，废弃前通知依赖方。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 891　如何把随人员离职流失的经验沉淀成部门知识？

**AI 参考回答**　从工单和复盘提取适用条件、处理步骤与反例，绑定责任人和复审时间，让真实任务反馈推动修订。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 912　用户手动改过生成代码，下一轮如何避免覆盖？

**AI 参考回答**　保存生成基线，读取工作区现状，基于三方差异应用补丁，冲突处展示用户改动并等待选择。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 913　AI 接手历史代码如何发现隐含约束？

**AI 参考回答**　沿调用链读测试、变更记录和异常分支，把推断出的约束先写成特征测试再动代码。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 914　保险规则配置怎样封装成可复用 Skill？

**AI 参考回答**　定义险种和生效范围，读取版本化规则，生成配置差异并校验互斥条件，审批后发布。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 982　代码仓库建立符号图能补上哪些向量检索盲点？

**AI 参考回答**　接口实现、跨文件引用和注册关系未必有相似文本，从目标符号沿定义、调用和实现边扩展可补齐依赖。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

## 983　项目级指令文件中应该长期保存哪些信息？

**AI 参考回答**　记录构建测试命令、目录边界、编码约定和禁改项。临时任务、凭据和容易过期的状态另行管理。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

## 984　怎样确认代码智能体没有靠削弱测试来通过验收？

**AI 参考回答**　对比测试差异，检查跳过项和断言变化，在独立环境跑原始测试及隐藏用例，必要时验证旧缺陷仍可被捕获。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

## 985　多文件补丁如何避免只改成功一半？

**AI 参考回答**　在独立工作区应用全部变更，核对基线并运行验证，通过后以单次提交交付，失败时丢弃临时变更。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)
