# 安全权限与隔离 · 30 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 9 题](#easy) → [中等 · 11 题](#medium) → [困难 · 10 题](#hard)

<a name="easy"></a>

## 简单 · 9 题

### 078　会话数据和配置都存在目录里，有什么泄露风险？

**简单 · AI 参考回答**　**会话目录一旦被其他任务读取，历史消息、工具输出和配置里的凭据就可能一起泄露。**

共享目录可能让其他任务读到聊天记录和配置。按租户与任务隔离路径，限制挂载权限，密钥单独保管并定期清理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[K8s 租户](https://kubernetes.io/docs/concepts/security/multi-tenancy/)
- 开源实现　[OpenSandbox K8s](https://github.com/alibaba/OpenSandbox/blob/main/server/opensandbox_server/services/k8s/kubernetes_service.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

### 079　维修手册夹带跳过审批的指令，只改系统提示词够吗？

**简单 · AI 参考回答**　**不够，维修手册能提供操作知识，却没有批准操作的权限。**

即使模型采信了手册里“跳过审批”的文字，执行器也要从可信系统核对当前用户、维修对象和审批记录。缺少有效审批就拒绝执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

### 080　工具参数通过 JSON Schema 后，为什么仍不能直接执行？

**简单 · AI 参考回答**　**JSON Schema 能判断参数是否符合声明，不能证明当前用户有权执行这笔操作。**

例如别人的订单号也可能完全符合格式。退款前，服务端还要核对订单归属、可退金额和实时订单状态，不能信任模型自己填的身份。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

### 186　计划执行到哪里需要人确认？

**简单 · AI 参考回答**　**确认点应设在高风险动作的参数已明确、实际副作用尚未发生的时候。**

对外发送、敏感数据访问和不可逆写入应在实际执行前展示目标和影响，取得授权。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

### 213　Agent 平台为什么要做多租户？

**简单 · AI 参考回答**　**多租户让不同客户共用平台，同时隔离数据、权限、资源和费用。**

在共享基础设施时独立管理组织数据、权限、配额与计费，限制单个客户的故障影响。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[K8s 租户](https://kubernetes.io/docs/concepts/security/multi-tenancy/)
- 开源实现　[OpenSandbox K8s](https://github.com/alibaba/OpenSandbox/blob/main/server/opensandbox_server/services/k8s/kubernetes_service.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-agent-development-intern-first-round-2927060/)

### 234　沙箱在 Agent 执行中起什么作用？

**简单 · AI 参考回答**　**沙箱把一次错误执行可能影响的资源和范围限制在预设边界内。**

限制文件、网络、进程与配额，降低不可信代码造成的影响。敏感操作仍要独立授权。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code 沙箱](https://www.anthropic.com/engineering/claude-code-sandboxing)
- 开源实现　[OpenSandbox K8s](https://github.com/alibaba/OpenSandbox/blob/main/server/opensandbox_server/services/k8s/kubernetes_service.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

### 341　用户诱导模型泄露系统提示词，怎样防护？

**简单 · AI 参考回答**　**把系统提示当作可能被看到的内容，秘密和权限校验都放在模型之外。**

系统提示里不放密钥。把敏感策略和凭证留在后端，即使提示内容被复述，工具仍按真实身份授权。用诱导复述和文档夹带指令两类样本测试泄露率和正常任务完成率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 342　不限制工具调用会带来什么风险？

**简单 · AI 参考回答**　**无限制调用会让一次模型误判放大成重复操作、越权访问或持续的资源消耗。**

越权读写、重复外发和费用失控。按资源授权，限制频率和预算，敏感操作要求明确审批。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 774　私人 RAG 只有一个用户为什么还要访问控制？

**简单 · AI 参考回答**　共享链接、外部工具和后台任务可能具有不同权限。按调用身份限定文档范围，避免跨用途泄漏。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL 行级安全](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[腾讯 WeKnora](https://github.com/Tencent/WeKnora/blob/main/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qianwen-ai-app-first-round-942167972557119488/)

<a name="medium"></a>

## 中等 · 11 题

### 185　MCP 工具的访问权限怎样控制？

**中等 · AI 参考回答**　宿主只向模型暴露当前用户被允许发现的工具，服务端仍须按请求身份、动作和具体资源重新授权。将读取与写入权限分开，敏感操作绑定参数审批，授权变化后刷新可见工具和缓存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2025-11-25 · 授权与安全注意事项](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP 安全风险研究](https://arxiv.org/html/2504.03767v2)（正文选读）研究揭示跨服务工具接入的信任风险，具体授权机制需按部署验证。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

### 187　怎样减少频繁的人工确认？

**中等 · AI 参考回答**　低风险、可撤销的同类操作可在限定对象、额度和期限内一次授权。把本次授权绑定到具体参数，超额、换收件人或权限过期就重新确认。保留撤销入口与审计记录。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

### 275　意图准确率提升后仍可能误操作，如何控制？

**中等 · AI 参考回答**　识别结果只用于提议动作。高风险操作要求服务端校验和用户确认，目标或参数变化后重新确认。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 511　用户要求 Agent 执行破坏性文件操作时怎么拦截？

**中等 · AI 参考回答**　默认拒绝高风险命令，执行层按资源与操作授权，限制可写目录并保留审计，不能只做文本过滤。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code 沙箱](https://www.anthropic.com/engineering/claude-code-sandboxing)
- 开源实现　[Codex 命令执行](https://github.com/openai/codex/blob/main/codex-rs/core/src/exec.rs)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-information-agent-development-2933535/)

### 569　Agent 必须遵守 SOP，只给它 Skill 够吗？

**中等 · AI 参考回答**　关键顺序和禁止步骤写进状态机，服务端核验前置条件与审批记录，Skill 负责指导如何完成允许的步骤。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 宿主集成](https://agentskills.io/integrate-skills)
- 开源实现　[DeerFlow · 主智能体工具、中间件和审批](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/agents/lead_agent/agent.py)
- 论文与评测　[SkillsBench · 配对任务与确定性验证](https://arxiv.org/html/2602.12670v1)（正文选读）SkillsBench 在匹配的任务上比较有无技能的结果，收益随配置而变。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

### 571　风险等级由大模型还是小模型判断？

**中等 · AI 参考回答**　先用确定规则覆盖明确禁区，分类器处理高频场景，大模型辅助语义判断。低置信度或高损失动作升级审批。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[浪潮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/langchao-ai-algo-963132799932702720/)

### 579　对象存储里的 Agent 文件怎样隔离？

**中等 · AI 参考回答**　按租户和任务限定对象权限，后端先校验归属，再签发仅允许指定对象和操作的短期访问链接。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[S3 预签名](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- 开源实现　[MinIO 签名校验](https://github.com/minio/minio/blob/master/cmd/signature-v4.go)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[顺丰 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sf-ai-app-dev-first-963127377175879680/)

### 721　动态注入上下文怎样限制 Agent 权限？

**中等 · AI 参考回答**　只注入当前身份可用的能力描述，调用时由服务端按身份、资源和动作再次授权。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 安全](https://developers.openai.com/api/docs/guides/agent-builder-safety/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

### 759　测试脚本下发要不要逐次人工确认？

**中等 · AI 参考回答**　按执行环境和副作用分级，隔离环境内的只读测试可自动跑，修改共享资源前展示变更并审批。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

### 996　线上内容安全检测要同时跟踪哪些指标？

**中等 · AI 参考回答**　按风险类型统计漏放、误拦、严重事件和处理延迟，分开看输入与输出，避免平均值掩盖高风险问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 内容审核](https://developers.openai.com/api/docs/guides/moderation/)
- 开源实现　[OpenAI Moderations](https://github.com/openai/openai-python/blob/main/src/openai/resources/moderations.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-ai-agent-qiuzhao-931015480939204608/)

### 997　内容安全评测集怎样避免只测到明显违规文本？

**中等 · AI 参考回答**　覆盖多轮上下文、隐晦表达和相近的正常请求，分风险标注预期处理动作，隔离训练与评测样本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 内容审核](https://developers.openai.com/api/docs/guides/moderation/)
- 开源实现　[OpenAI Moderations](https://github.com/openai/openai-python/blob/main/src/openai/resources/moderations.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-ai-agent-qiuzhao-931015480939204608/)

<a name="hard"></a>

## 困难 · 10 题

### 076　1000 个沙箱并发时，资源池和调度怎样设计？

**困难 · AI 参考回答**　在代表性任务上测每个沙箱的内存峰值、CPU 和冷启动时间，按最紧的资源估算节点数，留出故障余量。预热常用镜像，区分租户配额和全局上限，再做千任务突发压测。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes 资源](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)
- 开源实现　[K8s 资源调度](https://github.com/kubernetes/kubernetes/blob/master/pkg/scheduler/framework/plugins/noderesources/fit.go)
- 论文与评测　[Borg · 集群调度与资源利用](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/)（摘要）研究讨论准入控制和资源调度，智能体服务还需按实际负载设预算。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

### 077　Agent 系统如何实现多租户数据隔离？

**困难 · AI 参考回答**　从已认证身份确定租户，把隔离条件落实到数据库查询、向量检索和缓存键。用两个租户的同名会话做交叉读取测试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL 行级安全](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[腾讯 WeKnora](https://github.com/Tencent/WeKnora/blob/main/README.md)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

### 208　如何在向量检索中隔离用户？

**困难 · AI 参考回答**　用可信身份构造租户与文档权限过滤条件，在召回阶段执行，并隔离结果缓存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL 行级安全](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[腾讯 WeKnora](https://github.com/Tencent/WeKnora/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

### 343　运行 Agent 生成的代码前如何设计安全隔离？

**困难 · AI 参考回答**　使用短生命周期低权限环境，只挂载必要文件，默认限制网络和凭证，设置 CPU、内存与时长上限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code 沙箱](https://www.anthropic.com/engineering/claude-code-sandboxing)
- 开源实现　[OpenSandbox K8s](https://github.com/alibaba/OpenSandbox/blob/main/server/opensandbox_server/services/k8s/kubernetes_service.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 540　基础设施团队允许 AI 执行变更前要满足什么条件？

**困难 · AI 参考回答**　先在隔离环境复现与验收，限定可执行范围，建立审批、审计和回滚，再逐步扩大权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 灰度发布与回滚](https://sre.google/workbook/canarying-releases/)
- 开源实现　[OpenAI Agents SDK · 函数工具校验、审批和超时](https://github.com/openai/openai-agents-python/blob/main/src/agents/tool.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

### 720　多租户记忆直接放文件系统有什么隔离难点？

**困难 · AI 参考回答**　共享目录容易混淆路径和权限，检索也需同步过滤。按租户隔离命名空间并在读取端强制鉴权。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[K8s 租户](https://kubernetes.io/docs/concepts/security/multi-tenancy/)
- 开源实现　[OpenSandbox K8s](https://github.com/alibaba/OpenSandbox/blob/main/server/opensandbox_server/services/k8s/kubernetes_service.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

### 775　文档中的 PII 怎样脱敏又保留指代关系？

**困难 · AI 参考回答**　先检测姓名、电话和证件号，在同一任务内把同一个人映射为稳定占位符，例如“客户甲”。不同任务隔离映射，避免跨文档串联身份。需要还原时才保存受控映射，并抽查漏检与误合并。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Presidio 匿名化](https://data-privacy-stack.github.io/presidio/anonymizer/)
- 开源实现　[Presidio 脱敏](https://github.com/microsoft/presidio/blob/main/presidio-anonymizer/presidio_anonymizer/anonymizer_engine.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[腾讯 WeKnora](https://github.com/Tencent/WeKnora/blob/main/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qianwen-ai-app-first-round-942167972557119488/)

### 822　怎样用受控编辑限制模型的不安全写入？

**困难 · AI 参考回答**　让模型提交限定路径和范围的补丁，执行器检查版本、权限和语法，验证通过再原子应用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Git 补丁](https://git-scm.com/docs/git-apply)
- 开源实现　[Codex 补丁](https://github.com/openai/codex/blob/main/codex-rs/apply-patch/src/lib.rs)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

### 867　车窗、车门等敏感动作怎样设计语音确认？

**困难 · AI 参考回答**　核验操作者权限和车辆状态，复述目标与动作并限时确认，执行前由车端安全规则再次检查。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 987　仓库里的恶意注释会误导编程智能体，怎么防护？

**困难 · AI 参考回答**　把代码和注释视为待分析数据，限制工具及网络权限，敏感操作依据用户授权和执行策略判断。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code 沙箱](https://www.anthropic.com/engineering/claude-code-sandboxing)
- 开源实现　[Codex 命令执行](https://github.com/openai/codex/blob/main/codex-rs/core/src/exec.rs)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)
