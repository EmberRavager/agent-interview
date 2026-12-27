# MCP 与工具调用

[专题目录](README.md) · [面经来源](sources.md)

## 031　MCP 旧版 HTTP + SSE 和 Streamable HTTP 有何区别？

**AI 参考回答**　旧传输用 SSE 接收消息，再向独立端点发送请求。Streamable HTTP 统一端点，POST 可返回 JSON 或 SSE 流，SSE 是流格式。

[网易 · 面经原帖](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 032　怎样处理不同 MCP 协议版本的兼容问题？

**AI 参考回答**　先检查协议版本与双方声明的能力。可选功能走兼容路径，必要能力缺失就明确报错，避免静默跳过校验。

[网易 · 面经原帖](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 033　MCP 客户端和服务端从发现到调用如何交互？

**AI 参考回答**　确认服务能力后用 tools/list 获取工具和参数定义。选择工具后校验权限与参数，再通过 tools/call 调用，并分别处理协议错误和工具执行失败。

[网易 · 面经原帖](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 034　接入上百个 MCP 工具，如何选择候选？

**AI 参考回答**　先按权限和任务筛选少量候选，再加载完整的参数说明。用标注样本检查正确工具是否入选，必要时扩大检索范围。

[网易 · 面经原帖](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 035　从零实现一个 MCP 服务，工具怎么接入？

**AI 参考回答**　定义名称、说明、输入约束和执行处理器，用 SDK 注册。按部署方式选择本地 stdio 或远程 HTTP，再验证发现、调用和错误返回。

[迅雷 · 面经原帖](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 036　MCP、Function Calling、Skills 有什么区别？

**AI 参考回答**　模型用 Function Calling 表达调用意图，应用可通过 MCP 发现和调用外部工具。Skill 封装某类任务的步骤与资源，例如按团队规范审查代码。

[广州多家企业 · 面经原帖](https://linux.do/t/topic/2365650)

## 037　Skill 和工作流各自描述什么？

**AI 参考回答**　Skill 封装可复用的任务说明和资源。工作流规定执行顺序、条件和失败路径，一个工作流可以调用多个 Skill。

[快手 · 面经原帖](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 038　运行时怎样加载 Skill？

**AI 参考回答**　先加载名称和用途，选中后再读执行说明，遇到具体任务才取模板或脚本。每次执行仍受独立权限检查。

[快手 · 面经原帖](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 039　模型给出的工具调用格式或参数类型不合法，怎么办？

**AI 参考回答**　执行前校验名称和输入结构，把具体字段错误返回给模型做有限次修正。仍不合法就停止调用，避免带错参数执行。

[京东 · 面经原帖](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 040　工具调用三秒还没返回，超时时间怎么定？

**AI 参考回答**　结合下游延迟分布、任务剩余预算和用户时限设置超时。超时后先分辨是否已有副作用，再决定查询、降级或重试。

[京东 · 面经原帖](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)
