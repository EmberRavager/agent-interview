# Agent Atlas · 国内 Agent 工程师面试题库

[在线刷题与自测](https://emberravager.github.io/agent-interview/guide/) · [查看面经来源](guide/sources.md) · [纠错与投稿](https://github.com/EmberRavager/agent-interview/issues/new)

定期从国内公开面经中整理 Agent 工程师面试问题。保留影响解法的条件，附简短 AI 参考回答和题源链接。

**第 02 期 · 500 题，16 个专题，73 篇来源**

- **社区帖子**　25 篇，176 题。链接到牛客或 LINUX DO 的公开帖子，包含个人自述和社区作者整理。
- **面经整理**　48 篇，324 题。链接到面灵面经转述页，未逐条核对最初发帖人的原文。

题源包括个人自述及第三方复盘，未独立验证面试经历。题干为转述，部分原帖只开放节选。模型回答可用于自测，欢迎补充不同解法。

## 按考点复习

在线版可按公司、专题、本期新增或来源类型筛题，也可以从结果中随机抽取最多 10 题。收藏和进度保存在当前浏览器。

| 专题 | 题数 | 面试问题举例 |
| --- | ---: | --- |
| [Agent 架构与推理](guide/01_architecture.md) | 36 | 规划器给执行器的任务消息应包含哪些内容？ |
| [RAG 与检索](guide/02_retrieval.md) | 62 | Agent 在哪一轮触发 RAG 更合理？ |
| [上下文与记忆](guide/03_context.md) | 40 | RAG 与长期记忆的区别在哪里？ |
| [MCP 与工具调用](guide/04_tools.md) | 37 | 工具注册中心怎样描述上百个接口？ |
| [运行时与故障恢复](guide/05_runtime.md) | 26 | 人工审批被驳回或超时，任务怎样继续？ |
| [评测与优化](guide/06_evaluation.md) | 47 | LLM 评审可能偏好哪些答案，怎样修正？ |
| [Harness 与 AI 编程](guide/07_harness.md) | 24 | 一个大重构为什么可能不适合单 Agent？ |
| [多智能体与安全](guide/08_coordination.md) | 30 | 多个 Agent 产出相互冲突的结论，如何仲裁？ |
| [业务场景设计](guide/09_scenarios.md) | 36 | 智能客服如何处理退换货？ |
| [服务与工程实践](guide/10_engineering.md) | 44 | Python 类中 __new__、__init__ 与 super() 有什么关系？ |
| [模型与训练](guide/11_models.md) | 14 | 点积注意力为什么除以键维度的平方根？ |
| [数据库与中间件](guide/12_storage.md) | 37 | MQ 如何实现端到端业务效果只发生一次？ |
| [Java 与并发](guide/13_java.md) | 19 | Spring Bean 从创建到销毁经历哪些阶段？ |
| [网络与操作系统](guide/14_systems.md) | 17 | RPC 把一次远程调用拆成哪些步骤？ |
| [算法与手写题](guide/15_coding.md) | 24 | 带 parent_id 的扁平列表怎样还原森林？ |
| [项目复盘](guide/16_projects.md) | 7 | 如何证明自研 Harness 已被其他业务复用？ |

## 更新记录与收录规则

- 第 02 期新增 400 道（101–500），新增模型与训练、数据库与中间件、Java 与并发、网络与操作系统、算法与手写题、项目复盘。工程基础题来自涉及 Agent 的开发、全栈及算法等岗位面经。
- 第 01 期收录 100 道（001–100），原有题号保持不变。

计划每两周检索一次公开面经，长期目标为 500–1000 道有出处的题。合并同类问题，保留改变解法的追问，不收录自拟预测题。投稿请提供公开出处和问题位置，隐去个人隐私和保密内容。

维护时在 [bank.js](guide/bank.js) 末尾追加题目，保留历史 ID。运行 node build.mjs 校验数据并同步 Markdown，再核对网页页头的期次和统计。
