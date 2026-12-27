# 安全权限与隔离 · 30 题

[专题目录](README.md) · [面经来源](sources.md)

## 076　1000 个沙箱并发时，资源池和调度怎样设计？

**AI 参考回答**　按资源规格分池，以实测单实例开销估算容量。预热常用环境，按租户限并发，超出容量的任务排队或延后。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

## 077　Agent 系统如何实现多租户数据隔离？

**AI 参考回答**　从已认证身份确定租户，把隔离条件落实到数据库查询、向量检索和缓存键。用两个租户的同名会话做交叉读取测试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

## 078　会话数据和配置都存在目录里，有什么泄露风险？

**AI 参考回答**　共享目录可能让其他任务读到聊天记录和配置。按租户与任务隔离路径，限制挂载权限，密钥单独保管并定期清理。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 079　维修手册夹带跳过审批的指令，只改系统提示词够吗？

**AI 参考回答**　外部手册只能作为资料。执行层必须独立检查权限和审批状态，模型即使误读文本也不能绕过业务规则。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 080　工具参数通过 JSON Schema 后，为什么仍不能直接执行？

**AI 参考回答**　格式正确只说明数据形状合规。服务端仍要验证资源归属、金额上限和当前业务状态，例如用户不能靠传入别人的订单号申请退款。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 185　MCP 工具的访问权限怎样控制？

**AI 参考回答**　宿主只向模型暴露当前用户被允许发现的工具，服务端仍须按请求身份、动作和具体资源重新授权。将读取与写入权限分开，敏感操作绑定参数审批，授权变化后刷新可见工具和缓存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP 2025-11-25 · 授权与安全注意事项](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices)
- 开源实现　[OpenAI Agents SDK · MCP 工具转换和策略过滤](https://github.com/openai/openai-agents-python/blob/main/src/agents/mcp/util.py)
- 论文与评测　[MCP 安全风险研究](https://arxiv.org/html/2504.03767v2)（正文选读）研究揭示跨服务工具接入的信任风险，具体授权机制需按部署验证。
- 国内开发实践　[字节 DeerFlow · MCP 连接、授权与产物引用](https://github.com/bytedance/deer-flow/blob/main/docs/guide/mcp.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 186　计划执行到哪里需要人确认？

**AI 参考回答**　对外发送、敏感数据访问和不可逆写入应在实际执行前展示目标和影响，取得授权。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 187　怎样减少频繁的人工确认？

**AI 参考回答**　允许用户预先授权限定范围、额度和期限的低风险动作，超出边界时重新申请。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 208　如何在向量检索中隔离用户？

**AI 参考回答**　用可信身份构造租户与文档权限过滤条件，在召回阶段执行，并隔离结果缓存。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 213　Agent 平台为什么要做多租户？

**AI 参考回答**　在共享基础设施时独立管理组织数据、权限、配额与计费，限制单个客户的故障影响。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-agent-development-intern-first-round-2927060/)

## 234　沙箱在 Agent 执行中起什么作用？

**AI 参考回答**　限制文件、网络、进程与配额，降低不可信代码造成的影响。敏感操作仍要独立授权。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 275　意图准确率提升后仍可能误操作，如何控制？

**AI 参考回答**　识别结果只用于提议动作。高风险操作要求服务端校验和用户确认，目标或参数变化后重新确认。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 341　用户诱导模型泄露系统提示词，怎样防护？

**AI 参考回答**　提示词里不存密钥，敏感配置放在受控服务端。限制输出中的内部信息，并测试诱导场景。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 342　不限制工具调用会带来什么风险？

**AI 参考回答**　越权读写、重复外发和费用失控。按资源授权，限制频率和预算，敏感操作要求明确审批。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 343　运行 Agent 生成的代码前如何设计安全隔离？

**AI 参考回答**　使用短生命周期低权限环境，只挂载必要文件，默认限制网络和凭证，设置 CPU、内存与时长上限。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 511　用户要求 Agent 执行破坏性文件操作时怎么拦截？

**AI 参考回答**　默认拒绝高风险命令，执行层按资源与操作授权，限制可写目录并保留审计，不能只做文本过滤。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-information-agent-development-2933535/)

## 540　基础设施团队允许 AI 执行变更前要满足什么条件？

**AI 参考回答**　先在隔离环境复现与验收，限定可执行范围，建立审批、审计和回滚，再逐步扩大权限。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ai-application-dev-first-round-2948333/)

## 569　Agent 必须遵守 SOP，只给它 Skill 够吗？

**AI 参考回答**　关键顺序和禁止步骤写进状态机，服务端核验前置条件与审批记录，Skill 负责指导如何完成允许的步骤。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

## 571　风险等级由大模型还是小模型判断？

**AI 参考回答**　先用确定规则覆盖明确禁区，分类器处理高频场景，大模型辅助语义判断。低置信度或高损失动作升级审批。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[浪潮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/langchao-ai-algo-963132799932702720/)

## 579　对象存储里的 Agent 文件怎样隔离？

**AI 参考回答**　按租户和任务限定对象权限，后端先校验归属，再签发仅允许指定对象和操作的短期访问链接。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[顺丰 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/sf-ai-app-dev-first-963127377175879680/)

## 720　多租户记忆直接放文件系统有什么隔离难点？

**AI 参考回答**　共享目录容易混淆路径和权限，检索也需同步过滤。按租户隔离命名空间并在读取端强制鉴权。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

## 721　动态注入上下文怎样限制 Agent 权限？

**AI 参考回答**　只注入当前身份可用的能力描述，调用时由服务端按身份、资源和动作再次授权。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

## 759　测试脚本下发要不要逐次人工确认？

**AI 参考回答**　按执行环境和副作用分级，隔离环境内的只读测试可自动跑，修改共享资源前展示变更并审批。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

## 774　私人 RAG 只有一个用户为什么还要访问控制？

**AI 参考回答**　共享链接、外部工具和后台任务可能具有不同权限。按调用身份限定文档范围，避免跨用途泄漏。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qianwen-ai-app-first-round-942167972557119488/)

## 775　文档中的 PII 怎样脱敏又保留指代关系？

**AI 参考回答**　识别姓名、电话等个人标识，同一实体替换为一致占位符，必要的映射单独加密并限制访问。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qianwen-ai-app-first-round-942167972557119488/)

## 822　怎样用受控编辑限制模型的不安全写入？

**AI 参考回答**　让模型提交限定路径和范围的补丁，执行器检查版本、权限和语法，验证通过再原子应用。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 867　车窗、车门等敏感动作怎样设计语音确认？

**AI 参考回答**　核验操作者权限和车辆状态，复述目标与动作并限时确认，执行前由车端安全规则再次检查。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 987　仓库里的恶意注释会误导编程智能体，怎么防护？

**AI 参考回答**　把代码和注释视为待分析数据，限制工具及网络权限，敏感操作依据用户授权和执行策略判断。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-qiuzhao-930762829001424896/)

## 996　线上内容安全检测要同时跟踪哪些指标？

**AI 参考回答**　按风险类型统计漏放、误拦、严重事件和处理延迟，分开看输入与输出，避免平均值掩盖高风险问题。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-ai-agent-qiuzhao-931015480939204608/)

## 997　内容安全评测集怎样避免只测到明显违规文本？

**AI 参考回答**　覆盖多轮上下文、隐晦表达和相近的正常请求，分风险标注预期处理动作，隔离训练与评测样本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-ai-agent-qiuzhao-931015480939204608/)
