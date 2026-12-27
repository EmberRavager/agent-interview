# 服务与工程实践 · 34 题

[专题目录](README.md) · [面经来源](sources.md)

## 093　模型路由依据哪些条件？

**AI 参考回答**　先过滤不满足上下文、工具能力和数据合规要求的模型，再按任务难度、延迟预算和成本选择，用线上结果校准。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 096　两次问法相近，实际意图不同，怎样区分？

**AI 参考回答**　结合最近对话、业务状态和关键实体识别差异。若候选意图接近且会导致不同动作，先问一个能区分两者的问题。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 097　用户口语化、有错别字或意图不清，怎么处理？

**AI 参考回答**　保留原文并生成规范化查询，结合领域词典校正。型号、人名等不确定实体不强改，影响结果时先澄清。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 098　Agent 输出的 JSON 不稳定，怎样设计和校验 Schema？

**AI 参考回答**　明确必填字段、类型、枚举和可空规则。能用受约束输出就启用，服务端再次校验，失败时按字段报错并限制修复次数。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 100　选用大模型时，直接调用 API 还是私有化部署？

**AI 参考回答**　先看数据出域要求、并发规模和运维能力。用同一业务集对比效果、延迟及全周期成本，私有化要计入闲置算力与维护。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 160　不用消息中间件如何设计异步存取系统？

**AI 参考回答**　请求写入任务表后返回 ID，后台按租约领取并保存结果，客户端凭 ID 查询。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 161　HTTP 429 表示什么，客户端如何响应？

**AI 参考回答**　请求超过限额。遵守 Retry-After，限制并发并采用有上限的随机退避。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 162　POST、PUT 和 PATCH 的语义有何区别？

**AI 参考回答**　POST 交给目标处理，PUT 设置目标资源完整状态，PATCH 描述局部修改。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 163　POST 接口怎样支持业务幂等？

**AI 参考回答**　绑定请求键与参数摘要，原子登记处理状态。同键同参复用结果，参数冲突则拒绝。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 164　Redis 有持久化，为什么还需要数据库？

**AI 参考回答**　恢复机制不能替代复杂事务、约束与查询。按耐久性、访问模式和内存成本选择主存储。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 254　自然语言请求怎样变成接口调用链？

**AI 参考回答**　识别意图与实体，匹配接口契约，补齐和校验参数，按依赖执行并把回执转换为用户结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 255　异构业务接口的适配层怎么实现？

**AI 参考回答**　使用统一请求与响应模型，各适配器负责字段映射、鉴权、错误转换及版本兼容。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 256　大量历史记录怎样导出而不拖慢在线请求？

**AI 参考回答**　异步创建导出任务，按游标分批读取并流式写文件，完成后提供限时下载链接。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 276　业务接入 Agent，直接改 API 还是用 MCP 配置？

**AI 参考回答**　单一业务系统可先用轻量适配层把 API 转为模型工具。多个宿主需要共享能力、统一发现或集中维护接口时，再考虑 MCP 服务。无论哪条路径都要在业务端保留身份校验、幂等和调用审计。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MCP · 宿主、客户端和服务端](https://modelcontextprotocol.io/docs/learn/architecture)
- 开源实现　[Qwen-Agent · MCPManager 服务连接与工具包装](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/tools/mcp_manager.py)
- 论文与评测　[MCPBench · 接口及任务效果评估](https://arxiv.org/html/2504.11094v1)（正文选读）研究对比多个服务的任务表现、时间和消耗，未规定协议兼容策略。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 277　视频异步处理完成后如何通知用户？

**AI 参考回答**　提交时返回任务 ID，完成后推送状态事件。断线后允许通过任务 ID 查询结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 278　视频分片上传怎样支持断点续传？

**AI 参考回答**　为文件建立上传会话，逐片记录编号和校验结果。重连只传缺失分片，合并前校验完整性。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 279　Redis 中的上传记录是否需要过期时间？

**AI 参考回答**　按最长可恢复时间设置 TTL，活跃上传续期。超时后清理临时分片并允许重新开始。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 296　回测长任务如何异步执行？

**AI 参考回答**　冻结数据与策略版本，提交作业返回 ID。后台分段执行、保存检查点，完成后发布报告。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 304　多渠道消息分发器怎样工作？

**AI 参考回答**　验证渠道身份，把消息转成统一事件，按会话排序与去重，处理后经原渠道适配器回复。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 305　接入交互方式不同的新渠道，怎样扩展架构？

**AI 参考回答**　把文本、卡片、流式能力声明为渠道特性，统一业务事件，不支持的交互提供兼容视图。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 306　渠道异常断开时如何避免消息丢失？

**AI 参考回答**　持久化接收游标，退避重连并补拉缺口。源端不支持重放时明确提示并执行对账。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 307　会话锁应该锁到什么粒度？

**AI 参考回答**　以租户和会话 ID 作为键，只保护状态迁移。模型调用期间释放锁，写回时核对版本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 308　会话缓冲窗口设成 60 秒，如何证明合理？

**AI 参考回答**　对照不同窗口下的消息合并准确率、用户等待时长和误合并率，按渠道调整。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 462　消息队列返回结果怎样对应到原始请求？

**AI 参考回答**　提交时生成关联 ID，结果事件带回同一 ID，服务端更新任务并通知订阅者，避免频繁轮询。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 463　多用户共享工具时，限流和限制并发有什么差异？

**AI 参考回答**　按用户与工具维度用令牌桶限制单位时间请求量，再用带租约的信号量限制同时在途数量。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 512　弱网下 SSE 的重试哪些由浏览器负责？

**AI 参考回答**　原生 EventSource 通常自动重连并携带事件 ID，服务端负责补发。用 fetch 自行读流时需另写重连逻辑。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-information-agent-development-2933535/)

## 551　企业级数据接入到验收的流程怎样设计？

**AI 参考回答**　先确定来源与权限，执行清洗、校验和增量同步，保留数据血缘，用业务样本核对更新及删除效果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-llm-intern-first-2948892/)

## 714　实时推送失败，怎样让在线客户端及时补消息？

**AI 参考回答**　心跳带上最新序号，发现缺口按区间补拉，按消息 ID 去重，空闲时退避。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 715　大量群成员同时发消息怎么减少推送开销？

**AI 参考回答**　按群分区并合并短时间内的消息，网关按在线连接扇出，慢客户端切为拉取。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 770　商品计价系统怎样支持动态更新优惠策略？

**AI 参考回答**　把规则做成带版本的策略，明确优先级和叠加关系。订单记录计价快照，保证历史金额可复算。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

## 868　某 URL 任意一秒只能处理 100 次请求，如何精确限制？

**AI 参考回答**　用有序时间队列移除一秒前的记录，剩余不足一百才接收。多实例共享时把检查与写入原子化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-interview-06-931372614759481344/)

## 875　如何防止用户重复点击创建多个长任务？

**AI 参考回答**　客户端提供幂等键，服务端按用户和键设唯一约束，同键同参数返回既有任务，参数变化则拒绝。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

## 892　云端 Agent 平台怎样接入老旧服务？

**AI 参考回答**　用适配器把旧接口封装为有类型的工具，统一身份转换、限流和审计，从只读调用逐步迁移。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 893　模型 RPC 耗时长，怎样划分同步和异步调用？

**AI 参考回答**　同步链路只做校验、创建任务和快速响应，长推理由队列驱动，任务 ID 关联进度、取消和结果查询。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)
