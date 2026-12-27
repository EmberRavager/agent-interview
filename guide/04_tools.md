# MCP 与工具调用 · 37 题

[专题目录](README.md) · [面经来源](sources.md)

## 031　MCP 旧版 HTTP + SSE 和 Streamable HTTP 有何区别？

**AI 参考回答**　旧传输用 SSE 接收消息，再向独立端点发送请求。Streamable HTTP 统一端点，POST 可返回 JSON 或 SSE 流，SSE 是流格式。

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 032　怎样处理不同 MCP 协议版本的兼容问题？

**AI 参考回答**　先检查协议版本与双方声明的能力。可选功能走兼容路径，必要能力缺失就明确报错，避免静默跳过校验。

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 033　MCP 客户端和服务端从发现到调用如何交互？

**AI 参考回答**　确认服务能力后用 tools/list 获取工具和参数定义。选择工具后校验权限与参数，再通过 tools/call 调用，并分别处理协议错误和工具执行失败。

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 034　接入上百个 MCP 工具，如何选择候选？

**AI 参考回答**　先按权限和任务筛选少量候选，再加载完整的参数说明。用标注样本检查正确工具是否入选，必要时扩大检索范围。

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 035　从零实现一个 MCP 服务，工具怎么接入？

**AI 参考回答**　定义名称、说明、输入约束和执行处理器，用 SDK 注册。按部署方式选择本地 stdio 或远程 HTTP，再验证发现、调用和错误返回。

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 036　MCP、Function Calling、Skills 有什么区别？

**AI 参考回答**　模型用 Function Calling 表达调用意图，应用可通过 MCP 发现和调用外部工具。Skill 封装某类任务的步骤与资源，例如按团队规范审查代码。

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 037　Skill 和工作流各自描述什么？

**AI 参考回答**　Skill 封装可复用的任务说明和资源。工作流规定执行顺序、条件和失败路径，一个工作流可以调用多个 Skill。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 038　运行时怎样加载 Skill？

**AI 参考回答**　先加载名称和用途，选中后再读执行说明，遇到具体任务才取模板或脚本。每次执行仍受独立权限检查。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 039　模型给出的工具调用格式或参数类型不合法，怎么办？

**AI 参考回答**　执行前校验名称和输入结构，把具体字段错误返回给模型做有限次修正。仍不合法就停止调用，避免带错参数执行。

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 040　工具调用三秒还没返回，超时时间怎么定？

**AI 参考回答**　结合下游延迟分布、任务剩余预算和用户时限设置超时。超时后先分辨是否已有副作用，再决定查询、降级或重试。

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 101　Function Calling 怎样把模型输出变成一次实际调用？

**AI 参考回答**　向模型声明函数契约，解析调用请求，校验并执行后用调用 ID 回传结果。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 102　Pydantic 在工具参数校验中能做什么？

**AI 参考回答**　用模型类约束类型、范围和跨字段关系。需要拒绝隐式转换时启用严格模式。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 104　能用系统提示词写流程，为什么还要 Skill？

**AI 参考回答**　系统提示适合常驻规则，专项流程按需加载更省上下文，也便于单独更新和测试。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 105　一个 Skill 通常怎样组织文件？

**AI 参考回答**　入口文件 SKILL.md 写名称、适用条件和执行步骤，配套目录放脚本、参考资料与模板。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 106　流程太复杂，一个 SKILL.md 放不下怎么办？

**AI 参考回答**　入口保留路由和关键条件，把分支细节拆到可按需读取的文档，重复操作交给脚本。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 107　Skill 中的脚本是怎样执行的？

**AI 参考回答**　由运行时在授权环境中调用，限制参数、目录和执行时长，检查退出码及输出后再继续。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 134　外部 API 要做哪些改造才能作为 Agent 工具？

**AI 参考回答**　补充用途、参数契约、鉴权、超时与幂等约束，统一返回结构并隐藏内部凭证。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 135　如何划分 Skill 的粒度？

**AI 参考回答**　以一个可独立验收的目标为边界。复用频繁且依赖较少的步骤拆出，耦合紧密的保留在一起。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 137　两个工具功能相似，模型如何区分？

**AI 参考回答**　说明各自的适用前提、排除条件和参数示例，用容易混淆的请求测误选率。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 138　同一问题多次运行，工具顺序一定相同吗？

**AI 参考回答**　模型采样和工具返回都可能改变路径。必须固定的先后关系通过依赖图强制执行。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 184　Plan 模式下由谁调用工具？

**AI 参考回答**　计划声明步骤、依赖和所需能力，执行层按状态解析参数、鉴权调用，再回填结果。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 185　MCP 工具的访问权限怎样控制？

**AI 参考回答**　按用户、租户及资源授予最小范围，服务端对每次调用重新鉴权，发现阶段也过滤未授权工具。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 186　计划执行到哪里需要人确认？

**AI 参考回答**　对外发送、敏感数据访问和不可逆写入应在实际执行前展示目标和影响，取得授权。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 187　怎样减少频繁的人工确认？

**AI 参考回答**　允许用户预先授权限定范围、额度和期限的低风险动作，超出边界时重新申请。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 200　一个请求要调用多个工具时如何组织？

**AI 参考回答**　把输入输出依赖建成图，独立读操作并行，写操作按约束执行，分支失败时保留可用结果。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 201　MCP 的消息协议和传输层是什么关系？

**AI 参考回答**　消息使用 JSON-RPC 2.0，底层可经 stdio 或 Streamable HTTP 等传输。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 218　工具 description 如何提高选择准确率？

**AI 参考回答**　写出用途、触发条件、反例和关键参数含义，用相似任务对照测试选择结果。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 219　工具失败时怎样在重试、修正和降级间选择？

**AI 参考回答**　参数错先修正，临时故障有界退避，依赖不可用走降级路径，结果未知的写操作先对账。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 236　零散功能应封装成 Tool 还是 Skill？

**AI 参考回答**　单一可调用操作做 Tool，跨步骤的使用方法和判断规则做 Skill。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 237　已有普通 API，接入 MCP 能增加什么？

**AI 参考回答**　提供统一的能力发现、参数描述和调用协议，减少多客户端逐一适配。业务鉴权仍由服务端负责。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 263　能让模型动态编写 Skill 吗？

**AI 参考回答**　可以生成候选说明和脚本，但要在隔离环境验证、评审权限并版本化发布，不直接授予执行权。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 293　MCP 的 Host、Client 和 Server 如何分工？

**AI 参考回答**　Host 组织应用和授权，Client 处理协议交互，Server 提供工具或资源。一个 Host 可管理多个连接。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 301　把 Skill 执行封装成 CLI 有什么好处？

**AI 参考回答**　固定参数、输出和退出码，便于人工复现、脚本组合与自动化回归，减少模型临场拼装。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 302　CLI 参数不全怎样继续执行？

**AI 参考回答**　校验必填项，安全默认值可自动补足。资源身份、金额等影响操作范围的值必须确认。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 303　信息残缺匹配到多个资源时怎么办？

**AI 参考回答**　只列出有权访问的候选及区分字段，请用户确认唯一目标后再执行写入。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 334　工具第三步返回 50MB 数据，工程上怎么接住？

**AI 参考回答**　流式写对象存储，返回句柄、大小及字段索引。提供按范围读取和过滤工具，限制每次回填字节数。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 335　工具注册中心怎样描述上百个接口？

**AI 参考回答**　记录稳定 ID、版本、输入输出契约、权限和负责人，支持按能力检索、灰度下线和调用统计。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)
