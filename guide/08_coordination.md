# 多智能体与安全 · 30 题

[专题目录](README.md) · [面经来源](sources.md)

## 071　多 Agent 并行时会争哪些资源，如何隔离？

**AI 参考回答**　常见竞争包括模型配额、CPU、数据库连接和文件。按任务分配工作区，用并发限制和配额控制共享资源。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 072　多个 Agent 的上下文和状态该共享还是通过消息传递？

**AI 参考回答**　各自保存私有推理所需的任务状态，跨任务只传必要输入与产物。共享事实统一版本管理，避免复制整段会话。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 073　多个 Agent 同时修改同一文件，如何避免冲突？

**AI 参考回答**　使用独立工作区和同一基线生成变更，再由协调者串行合并。发现版本冲突就重新计算补丁并运行测试。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 074　子 Agent 挂掉后，怎么让总任务继续？

**AI 参考回答**　持久化子任务进度并设置超时。独立分支继续执行，失败分支从安全边界重派，缺少必需产物时暂停依赖步骤。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 075　子 Agent 怎样把任务进度和结果交给中心调度器？

**AI 参考回答**　消息携带任务 ID、父任务 ID、状态、产物引用和错误信息。调度器按事件 ID 去重，检查依赖齐备后继续。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 076　1000 个沙箱并发时，资源池和调度怎样设计？

**AI 参考回答**　按资源规格分池，以实测单实例开销估算容量。预热常用环境，按租户限并发，超出容量的任务排队或延后。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

## 077　Agent 系统如何实现多租户数据隔离？

**AI 参考回答**　从已认证身份确定租户，把隔离条件落实到数据库查询、向量检索和缓存键。用两个租户的同名会话做交叉读取测试。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

## 078　会话数据和配置都存在目录里，有什么泄露风险？

**AI 参考回答**　共享目录可能让其他任务读到聊天记录和配置。按租户与任务隔离路径，限制挂载权限，密钥单独保管并定期清理。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 079　维修手册夹带跳过审批的指令，只改系统提示词够吗？

**AI 参考回答**　外部手册只能作为资料。执行层必须独立检查权限和审批状态，模型即使误读文本也不能绕过业务规则。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 080　工具参数通过 JSON Schema 后，为什么仍不能直接执行？

**AI 参考回答**　格式正确只说明数据形状合规。服务端仍要验证资源归属、金额上限和当前业务状态，例如用户不能靠传入别人的订单号申请退款。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 130　中心调度 Agent 怎样界定子任务的职责？

**AI 参考回答**　为子任务声明输入、可用工具、产出契约和失败出口，中心层验证结果、处理冲突并汇总。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 131　多 Agent 常见协作模式有哪些？

**AI 参考回答**　主管分派适合统一把关，角色交接适合连续对话，并行分支适合能独立验收的任务。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 213　Agent 平台为什么要做多租户？

**AI 参考回答**　在共享基础设施时独立管理组织数据、权限、配额与计费，限制单个客户的故障影响。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-agent-development-intern-first-round-2927060/)

## 222　如何避免多个 Agent 层层放大幻觉？

**AI 参考回答**　交接时附证据和置信度，保留原始出处。关键事实由独立工具核验，投票不能代替证据。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 234　沙箱在 Agent 执行中起什么作用？

**AI 参考回答**　限制文件、网络、进程与配额，降低不可信代码造成的影响。敏感操作仍要独立授权。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 238　调度模型虚构不存在的能力怎么处理？

**AI 参考回答**　只允许从当前注册且已授权的能力中选择，执行前校验名称和参数，失败时返回可用候选。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-test-development-second-round-2915577/)

## 275　意图准确率提升后仍可能误操作，如何控制？

**AI 参考回答**　识别结果只用于提议动作。高风险操作要求服务端校验和用户确认，目标或参数变化后重新确认。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 292　子 Agent 的工具和消息权限如何隔离？

**AI 参考回答**　按子任务签发能力范围，消息只投递给指定接收方。服务端校验工具、资源与会话归属。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 341　用户诱导模型泄露系统提示词，怎样防护？

**AI 参考回答**　提示词里不存密钥，敏感配置放在受控服务端。限制输出中的内部信息，并测试诱导场景。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 342　不限制工具调用会带来什么风险？

**AI 参考回答**　越权读写、重复外发和费用失控。按资源授权，限制频率和预算，敏感操作要求明确审批。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 343　运行 Agent 生成的代码前如何设计安全隔离？

**AI 参考回答**　使用短生命周期低权限环境，只挂载必要文件，默认限制网络和凭证，设置 CPU、内存与时长上限。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 351　Coordinator 与角色分工模式有何区别？

**AI 参考回答**　协调者模式规定任务归属、调度和合并权，角色模式规定专业职责。两种设计可以同时使用。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 352　Coordinator 和自组织 Swarm 如何取舍？

**AI 参考回答**　集中调度便于统一约束与审计，自组织适合局部协作，但更难控制重复执行、预算和全局一致性。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 353　中心协调者的吞吐瓶颈怎么识别？

**AI 参考回答**　观察等待调度时长、消息积压、上下文大小和工作节点空闲率，区分调度拥塞与执行拥塞。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 354　中心 Coordinator 崩溃，如何恢复？

**AI 参考回答**　持久化任务图和分派记录，选出新负责人后先核对已完成产物，再重新派发未完成步骤。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 355　多个 Coordinator 能否直接消除单点？

**AI 参考回答**　可按任务分片并配置主备，但同一任务仍需明确所有者，避免重复分派和冲突提交。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 356　如何评估子任务之间的耦合度？

**AI 参考回答**　观察共享文件、接口依赖、前置产物和合并冲突率。频繁交换中间状态通常表示拆分不合适。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 357　任务拆分无法完全隔离时如何协作？

**AI 参考回答**　先约定共享接口和变更顺序，共享资源由单一负责人合并，其他部分独立执行并联合测试。

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 363　模型输出不稳定时哪些情况必须转人工？

**AI 参考回答**　高风险操作、证据冲突或反复修复仍无法通过校验时暂停，交付原始请求、已查证据与待定事项。

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-agent-second-round-945724923471761408/)

## 474　多个 Agent 产出相互冲突的结论，如何仲裁？

**AI 参考回答**　对齐任务版本和证据来源，先用确定性检查裁决事实。证据仍冲突就保留分歧并升级处理。

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)
