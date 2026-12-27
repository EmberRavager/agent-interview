# MCP 与工具调用 · 52 题

[专题目录](README.md) · [面经来源](sources.md)

## 031　MCP 旧版 HTTP + SSE 和 Streamable HTTP 有何区别？

**AI 参考回答**　旧传输用 SSE 接收消息，再向独立端点发送请求。Streamable HTTP 统一端点，POST 可返回 JSON 或 SSE 流，SSE 是流格式。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 032　怎样处理不同 MCP 协议版本的兼容问题？

**AI 参考回答**　先检查协议版本与双方声明的能力。可选功能走兼容路径，必要能力缺失就明确报错，避免静默跳过校验。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 033　MCP 客户端和服务端从发现到调用如何交互？

**AI 参考回答**　确认服务能力后用 tools/list 获取工具和参数定义。选择工具后校验权限与参数，再通过 tools/call 调用，并分别处理协议错误和工具执行失败。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 034　接入上百个 MCP 工具，如何选择候选？

**AI 参考回答**　先按权限和任务筛选少量候选，再加载完整的参数说明。用标注样本检查正确工具是否入选，必要时扩大检索范围。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938914958287306752?sourceSSR=post)

## 035　从零实现一个 MCP 服务，工具怎么接入？

**AI 参考回答**　定义名称、说明、输入约束和执行处理器，用 SDK 注册。按部署方式选择本地 stdio 或远程 HTTP，再验证发现、调用和错误返回。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 036　MCP、Function Calling、Skills 有什么区别？

**AI 参考回答**　模型用 Function Calling 表达调用意图，应用可通过 MCP 发现和调用外部工具。Skill 封装某类任务的步骤与资源，例如按团队规范审查代码。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 037　Skill 和工作流各自描述什么？

**AI 参考回答**　Skill 封装可复用的任务说明和资源。工作流规定执行顺序、条件和失败路径，一个工作流可以调用多个 Skill。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541475766206464?sourceSSR=post)

## 038　运行时怎样加载 Skill？

**AI 参考回答**　先加载名称和用途，选中后再读执行说明，遇到具体任务才取模板或脚本。每次执行仍受独立权限检查。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 039　模型给出的工具调用格式或参数类型不合法，怎么办？

**AI 参考回答**　执行前校验名称和输入结构，把具体字段错误返回给模型做有限次修正。仍不合法就停止调用，避免带错参数执行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 040　工具调用三秒还没返回，超时时间怎么定？

**AI 参考回答**　结合下游延迟分布、任务剩余预算和用户时限设置超时。超时后先分辨是否已有副作用，再决定查询、降级或重试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 101　Function Calling 怎样把模型输出变成一次实际调用？

**AI 参考回答**　向模型声明函数契约，解析调用请求，校验并执行后用调用 ID 回传结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 102　Pydantic 在工具参数校验中能做什么？

**AI 参考回答**　用模型类约束类型、范围和跨字段关系。需要拒绝隐式转换时启用严格模式。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 104　能用系统提示词写流程，为什么还要 Skill？

**AI 参考回答**　系统提示适合常驻规则，专项流程按需加载更省上下文，也便于单独更新和测试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 105　一个 Skill 通常怎样组织文件？

**AI 参考回答**　入口文件 SKILL.md 写名称、适用条件和执行步骤，配套目录放脚本、参考资料与模板。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 106　流程太复杂，一个 SKILL.md 放不下怎么办？

**AI 参考回答**　入口保留路由和关键条件，把分支细节拆到可按需读取的文档，重复操作交给脚本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 107　Skill 中的脚本是怎样执行的？

**AI 参考回答**　由运行时在授权环境中调用，限制参数、目录和执行时长，检查退出码及输出后再继续。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/962049068715220992?sourceSSR=post)

## 134　外部 API 要做哪些改造才能作为 Agent 工具？

**AI 参考回答**　补充用途、参数契约、鉴权、超时与幂等约束，统一返回结构并隐藏内部凭证。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 135　如何划分 Skill 的粒度？

**AI 参考回答**　以一个可独立验收的目标为边界。复用频繁且依赖较少的步骤拆出，耦合紧密的保留在一起。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 137　两个工具功能相似，模型如何区分？

**AI 参考回答**　说明各自的适用前提、排除条件和参数示例，用容易混淆的请求测误选率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 138　同一问题多次运行，工具顺序一定相同吗？

**AI 参考回答**　模型采样和工具返回都可能改变路径。必须固定的先后关系通过依赖图强制执行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 184　Plan 模式下由谁调用工具？

**AI 参考回答**　计划声明步骤、依赖和所需能力，执行层按状态解析参数、鉴权调用，再回填结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 200　一个请求要调用多个工具时如何组织？

**AI 参考回答**　把输入输出依赖建成图，独立读操作并行，写操作按约束执行，分支失败时保留可用结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 201　MCP 的消息协议和传输层是什么关系？

**AI 参考回答**　消息使用 JSON-RPC 2.0，底层可经 stdio 或 Streamable HTTP 等传输。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 218　工具 description 如何提高选择准确率？

**AI 参考回答**　写出用途、触发条件、反例和关键参数含义，用相似任务对照测试选择结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 219　工具失败时怎样在重试、修正和降级间选择？

**AI 参考回答**　参数错先修正，临时故障有界退避，依赖不可用走降级路径，结果未知的写操作先对账。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 236　零散功能应封装成 Tool 还是 Skill？

**AI 参考回答**　单一可调用操作做 Tool，跨步骤的使用方法和判断规则做 Skill。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 237　已有普通 API，接入 MCP 能增加什么？

**AI 参考回答**　提供统一的能力发现、参数描述和调用协议，减少多客户端逐一适配。业务鉴权仍由服务端负责。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 263　能让模型动态编写 Skill 吗？

**AI 参考回答**　可以生成候选说明和脚本，但要在隔离环境验证、评审权限并版本化发布，不直接授予执行权。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 293　MCP 的 Host、Client 和 Server 如何分工？

**AI 参考回答**　Host 组织应用和授权，Client 处理协议交互，Server 提供工具或资源。一个 Host 可管理多个连接。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 301　把 Skill 执行封装成 CLI 有什么好处？

**AI 参考回答**　固定参数、输出和退出码，便于人工复现、脚本组合与自动化回归，减少模型临场拼装。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 302　CLI 参数不全怎样继续执行？

**AI 参考回答**　校验必填项，安全默认值可自动补足。资源身份、金额等影响操作范围的值必须确认。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 303　信息残缺匹配到多个资源时怎么办？

**AI 参考回答**　只列出有权访问的候选及区分字段，请用户确认唯一目标后再执行写入。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 334　工具第三步返回 50MB 数据，工程上怎么接住？

**AI 参考回答**　流式写对象存储，返回句柄、大小及字段索引。提供按范围读取和过滤工具，限制每次回填字节数。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 335　工具注册中心怎样描述上百个接口？

**AI 参考回答**　记录稳定 ID、版本、输入输出契约、权限和负责人，支持按能力检索、灰度下线和调用统计。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 506　Skill 增长到多少会开始混淆，如何测出拐点？

**AI 参考回答**　逐批加入语义相近的 Skill，在固定请求集记录误选率、拒选率和上下文长度，按实测定阈值。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-dev-2938917/)

## 508　工具调用率提高就代表效果更好吗？

**AI 参考回答**　拆开应调用时的召回率与不该调用时的误调率，再对照成功率和成本，防止过度调用。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[BOSS 直聘 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/boss-zhipin-agent-dev-944246887245271040/)

## 538　工具执行成功之后仍会出什么问题？

**AI 参考回答**　接口可能返回过期、空缺或语义错误的数据。回填前检查版本、完整性和业务后置条件。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

## 539　MCP 服务和 Skill 附带的脚本怎么选？

**AI 参考回答**　多客户端共享、需要服务端集中授权时选 MCP。局部可重复处理可随 Skill 提供受控脚本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

## 572　Function Calling 本身负责理解用户意图吗？

**AI 参考回答**　模型结合对话和工具描述提出调用，协议只承载结构化请求。应用仍需验证意图与参数是否匹配。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-llm-app-first-round-958315267099037696/)

## 580　用 MCP 接入企业内部系统时，信任边界怎么划？

**AI 参考回答**　在服务端映射真实用户权限，按业务操作暴露最小能力。敏感写入经独立审批，调用和结果全程审计。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[顺丰 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sf-ai-app-dev-third-963128598469025792/)

## 603　接入 MCP 后还能省掉哪些适配工作？

**AI 参考回答**　通用发现和调用可复用客户端。内部字段转换、权限映射、错误归类和业务语义仍需适配。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

## 632　什么时候直接写本地函数比搭 MCP 服务更合适？

**AI 参考回答**　单应用内部、强类型且低延迟的能力可直接调用。多客户端共享、独立发布时再引入协议边界。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-second-round-946729562656772096/)

## 673　两个参数单独合法但组合违反业务规则，能自动重试吗？

**AI 参考回答**　返回跨字段约束和可改字段，只有存在确定修正依据时才重试。影响用户意图的改动要重新确认。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-2942408/)

## 740　接口已校验工具参数，本体还能额外校验什么？

**AI 参考回答**　接口常检查单次请求的类型和范围，本体还可约束跨对象关系、业务状态与动作前提。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

## 772　不同工具的参数、权限、超时与重试如何统一管理？

**AI 参考回答**　用注册表保存每个工具的模式和策略，执行器统一做校验、鉴权、限时与审计，重试按幂等性配置。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-application-dev-intern-first-round-945984162802995200/)

## 776　只给模型一个 MCP 服务目录，为什么工具还不能执行？

**AI 参考回答**　宿主需要建立客户端连接、完成初始化、获取工具定义并注册调用路由，目录仅描述可用服务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

## 777　用户只指定 MCP 服务名，模型怎么拿到正确参数？

**AI 参考回答**　宿主先解析服务名并鉴权，按需获取工具模式，下一轮把相关定义传给模型再校验生成参数。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

## 778　远程能力信息为何不直接写死在 Skill 里？

**AI 参考回答**　动态目录可按身份和版本返回当前能力，Skill 保存何时使用的规则，避免每次接口变更都重新分发文件。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

## 779　Chat Completions 响应里怎样识别工具调用？

**AI 参考回答**　读取消息的 tool_calls，逐项解析函数名和 arguments，结果用对应的 tool_call_id 回传。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ant-group-agent-2934122/)

## 818　MCP 的工具、资源和提示请求同时到达，怎样对应响应？

**AI 参考回答**　用 JSON-RPC 请求 ID 关联结果，独立请求可并发并乱序返回，有依赖的操作由调用方显式排序。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 833　哪些工具结果适合缓存，缓存键怎么设计？

**AI 参考回答**　稳定只读结果适合缓存，键包含租户、权限范围、参数和数据版本，过期时间按数据变化频率设置。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 918　工具结果为什么要单独使用 Tool Message？

**AI 参考回答**　角色和调用 ID 能标明数据来自哪次执行，便于关联并行调用，也避免把外部结果混成用户指令。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)
