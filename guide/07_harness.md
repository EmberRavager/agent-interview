# Harness 与 AI 编程 · 24 题

[专题目录](README.md) · [面经来源](sources.md)

## 061　Harness 和 LangChain 的区别是什么？

**AI 参考回答**　LangChain 是可用于构建应用的框架。Harness 指围绕模型搭建的工作环境、约束与验证机制，可用不同框架实现。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 062　举一个 Harness 设计不当导致的问题，如何排查？

**AI 参考回答**　可用测试在错误目录运行作例子。核对工作目录、命令和实际执行的用例数，再固定项目根目录，零用例时阻止通过。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932016298563809280?sourceSSR=post)

## 063　不同运行时的事件格式怎么适配？

**AI 参考回答**　统一任务、步骤、调用 ID 和事件类型，适配层转换各自的增量、完成与错误事件。保留原始事件用于排查。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 064　除了事件，适配不同 Agent Runtime 还要处理什么？

**AI 参考回答**　统一任务启动、暂停、恢复、取消、工具权限与状态存储。列出各后端的能力差异，缺少必要能力时明确拒绝。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 065　团队使用不同 Coding Agent，如何统一开发规范？

**AI 参考回答**　维护一份版本化规则，按工具同步到各自入口。格式、测试和依赖边界交给 CI 检查，避免仅靠模型遵守。

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 066　如何评价 Agent 生成的代码质量？

**AI 参考回答**　先用独立于生成过程的测试验证需求，再检查回归、越权和无关改动。用相同仓库快照对比任务通过率与人工返工时间，防止改弱测试也被算作成功。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

## 067　拿到线上报错日志，代码问答 Agent 能定位 Bug 吗？

**AI 参考回答**　先匹配发布版本和调用栈，再检索关联代码与变更。用最小复现验证假设，证据不足时只给候选位置。

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 068　用 AI 开发一个需求的完整流程是什么？

**AI 参考回答**　先写清验收条件，让工具读相关代码并提出小步方案。分批修改，每步运行测试，最后人工检查差异和回滚路径。

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

## 069　你和 AI 一起做方案，容易漏掉哪些资深工程师会关注的问题？

**AI 参考回答**　常见遗漏是历史数据迁移、兼容旧客户端、容量峰值与失败回滚。结合真实项目说明评审发现了什么、后来补了什么。

[上海初创 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939554787337441280?sourceSSR=post)

## 070　同一模型在不同编程工具里，怎样对比效果？

**AI 参考回答**　比较实际输入文件、系统指令、检索范围、工具权限和重试预算。用同一仓库快照与验收测试复跑，才能区分工具差异和随机波动。

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 145　规格驱动开发 SDD 有哪些收益和风险？

**AI 参考回答**　先写可验收规格，再生成实现与测试。能减少需求歧义，但规格过时或写错也会系统性放大错误。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 146　怎样保证生成代码长期可维护？

**AI 参考回答**　让变更遵守现有模块边界，限制无关改动。评审接口、依赖和复杂度，并跟踪返工率。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 202　从零设计 AI IDE 会先搭哪些模块？

**AI 参考回答**　编辑器接入代码索引和上下文选择，模型生成补丁，隔离执行测试，用户审查变更并可撤销。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 229　如何防止 AI 生成的代码直接污染主分支？

**AI 参考回答**　独立分支提交最小改动，要求自动检查和人工评审通过，保护主分支并准备回滚。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 283　自动修复线上 Bug，测试通过后还需要什么？

**AI 参考回答**　复现、修改、回归后还需代码评审、风险检查、灰度发布及线上观测，异常时回滚。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 316　Claude Code、OpenCode 这类编码助手如何执行一个任务？

**AI 参考回答**　应用组装仓库上下文，模型提出读写或测试动作，运行时校验权限再执行，按结果迭代到验收。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

## 317　日常编码经验怎么沉淀成可复用 Skill？

**AI 参考回答**　找出重复且有明确验收条件的操作，写出适用范围、步骤和检查命令，用新仓库验证迁移性。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-agent-development-interview-2952283/)

## 338　Harness 和 Orchestrator 的边界在哪里？

**AI 参考回答**　编排器决定任务和节点调度，Harness 还包括环境、工具约束、反馈和测试，前者可以是后者的一部分。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 339　不依赖开源框架，自建 Agent 要实现哪些模块？

**AI 参考回答**　至少需要模型适配、上下文、执行循环、工具契约、状态和停止条件。生产场景还要加追踪与恢复。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 346　如果要改进 Codex 这类助手，怎样确定优先级？

**AI 参考回答**　按失败轨迹区分定位错误、改动不完整和测试缺失，优先修影响面大且能用独立测试验证的问题。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 347　已有成熟编码助手，什么情况下还值得自研？

**AI 参考回答**　当合规、专有工具或部署约束无法通过扩展满足时，比较自研和二次开发的持续成本。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 348　Coding Agent 怎样处理长周期复杂重构？

**AI 参考回答**　先建立可执行的基线测试，按依赖拆成可独立合并的小改动，每步记录差异、验收结果和下一阶段目标。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 349　怎样降低编码助手虚构 API 的风险？

**AI 参考回答**　先查当前依赖版本和实际符号定义，再做类型检查、构建和针对性测试，缺少依据时禁止假定接口存在。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 350　一个大重构为什么可能不适合单 Agent？

**AI 参考回答**　上下文跨度和串行耗时可能过高。只有模块契约清楚且能独立测试时，才值得拆出并行工作。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)
