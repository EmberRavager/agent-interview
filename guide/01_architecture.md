# Agent 架构与推理

[专题目录](README.md) · [面经来源](sources.md)

## 001　风控归因为什么拆成三级 Agent？单层做不到吗？

**AI 参考回答**　先解释归因要协调哪些独立证据。只有编排、领域分析和复核各有清晰职责，且对照实验显示收益时才保留三级，否则合并。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

## 002　Agent 和一次普通的大模型调用有什么区别？

**AI 参考回答**　一次调用只负责生成结果。Agent 围绕目标维护状态，根据工具反馈决定下一步，直到完成或触发停止条件。

[快手 · 面经原帖](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 003　ReAct 的三个环节在代码里分别传什么？

**AI 参考回答**　模型接收目标和历史观察，输出下一步动作及参数。运行时执行后将结果或错误绑定到调用 ID，作为下一轮观察，无需保存模型私有推理。

[京东 · 面经原帖](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 004　ReAct 和先规划再执行各适合什么任务？

**AI 参考回答**　信息逐步揭晓时边观察边行动。依赖清晰、步骤可检查时先列计划，执行中遇到新约束再局部调整。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 005　Planner、Executor 和 Checker 在循环里怎样分工？

**AI 参考回答**　规划器拆目标和验收条件，执行器调用工具，检查器用证据判定完成、修正或重规划。运行时统一限制预算。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 006　上一轮执行结果怎样传给下一轮？

**AI 参考回答**　把工具返回值关联到对应调用，写入消息历史和任务状态。下一轮按相关性取回结果，过长的内容保留摘要与引用。

[快手 · 面经原帖](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 007　Agent 怎么判断分析已经结束？

**AI 参考回答**　业务完成要有可验证的证据，分析类任务要逐项检查结论是否覆盖目标、有无关键缺口。预算耗尽时明确标为部分完成。

[快手 · 面经原帖](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 008　Agent 在几条路径之间来回震荡，怎么处理？

**AI 参考回答**　比较每轮状态、动作和新增证据。若反复回到同一状态且没有进展，就切换策略或向用户澄清，达到预算上限后停止。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/938913714646929408?sourceSSR=post)

## 009　项目为什么选 LangGraph？工作流如何组织？

**AI 参考回答**　将检索、生成和验证建成节点，状态保存证据与进度，条件边负责分支和回退。需要循环和恢复时图结构更清晰。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 010　LLM Runtime 与 Tool Runtime 各负责哪部分？

**AI 参考回答**　前者处理模型请求、路由、流式输出和用量。后者负责参数校验、鉴权、实际执行和异常处理，两者通过调用 ID 关联。

[百度 · 面经原帖](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)
