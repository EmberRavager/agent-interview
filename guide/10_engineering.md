# 服务与工程实践 · 44 题

[专题目录](README.md) · [面经来源](sources.md)

## 091　SSE 与 WebSocket 有何区别？后者是半双工吗？

**AI 参考回答**　WebSocket 支持全双工通信。SSE 通过 HTTP 响应持续向客户端推送事件，反向指令通常另发请求。

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 092　Agent 的流式回答从模型到页面怎么传？

**AI 参考回答**　服务端把模型增量、工具状态和完成信号封装为带序号的事件。客户端按任务合并文本，分开显示进度和错误。

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 093　模型路由依据哪些条件？

**AI 参考回答**　先过滤不满足上下文、工具能力和数据合规要求的模型，再按任务难度、延迟预算和成本选择，用线上结果校准。

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 094　告警系统用定时轮询还是消息队列触发？

**AI 参考回答**　上游只能查询时轮询易接入，但存在延迟和空查。消息队列适合实时事件和削峰，需要处理重复、积压与丢失补偿。

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 095　轮询任务增长后，如何避免同时触发造成压力？

**AI 参考回答**　按任务 ID 分片并错开触发时间，每批限制并发。监控队列延迟和下游负载，必要时降低低优先级任务频率。

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 096　两次问法相近，实际意图不同，怎样区分？

**AI 参考回答**　结合最近对话、业务状态和关键实体识别差异。若候选意图接近且会导致不同动作，先问一个能区分两者的问题。

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 097　用户口语化、有错别字或意图不清，怎么处理？

**AI 参考回答**　保留原文并生成规范化查询，结合领域词典校正。型号、人名等不确定实体不强改，影响结果时先澄清。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 098　Agent 输出的 JSON 不稳定，怎样设计和校验 Schema？

**AI 参考回答**　明确必填字段、类型、枚举和可空规则。能用受约束输出就启用，服务端再次校验，失败时按字段报错并限制修复次数。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 099　如何优化 AI 使用成本，怎么衡量实际收益？

**AI 参考回答**　按成功任务统计模型、工具和重试成本。对高消耗环节做缓存、裁剪或模型分流，用同一批任务对比成本、时延和成功率。

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 100　选用大模型时，直接调用 API 还是私有化部署？

**AI 参考回答**　先看数据出域要求、并发规模和运维能力。用同一业务集对比效果、延迟及全周期成本，私有化要计入闲置算力与维护。

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 160　不用消息中间件如何设计异步存取系统？

**AI 参考回答**　请求写入任务表后返回 ID，后台按租约领取并保存结果，客户端凭 ID 查询。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 161　HTTP 429 表示什么，客户端如何响应？

**AI 参考回答**　请求超过限额。遵守 Retry-After，限制并发并采用有上限的随机退避。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 162　POST、PUT 和 PATCH 的语义有何区别？

**AI 参考回答**　POST 交给目标处理，PUT 设置目标资源完整状态，PATCH 描述局部修改。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 163　POST 接口怎样支持业务幂等？

**AI 参考回答**　绑定请求键与参数摘要，原子登记处理状态。同键同参复用结果，参数冲突则拒绝。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 164　Redis 有持久化，为什么还需要数据库？

**AI 参考回答**　恢复机制不能替代复杂事务、约束与查询。按耐久性、访问模式和内存成本选择主存储。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 165　如何在消息积压恶化前发现问题？

**AI 参考回答**　监测生产与消费速率差、最老未消费消息年龄及各分区滞后量，按持续时间告警。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 166　客户端和服务端跨网关，一次 curl 请求如何往返？

**AI 参考回答**　解析域名，按路由将包交给下一跳，建立连接并按需协商 TLS，服务端处理后按返回路由响应。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

## 167　ARP 解决哪一段寻址问题？

**AI 参考回答**　在本地 IPv4 链路内把下一跳地址解析为 MAC。跨网段时查询网关而非远端主机。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

## 179　CPU 利用率低为何系统仍然很慢？

**AI 参考回答**　检查 I/O 等待、锁竞争和连接池排队。根据阻塞位置优化并发或缩短临界区。

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

## 180　单向传输 100ms、服务端处理 70ms，一次 HTTP 请求多久？

**AI 参考回答**　已建连接、对称链路且忽略传输体积时约 270ms。新连接还需计算握手成本。

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

## 181　如何排查 CPU 突然打满？

**AI 参考回答**　先定位进程与线程，再采样热点栈，对齐请求量、GC 和发布变化，复测定位出的热点。

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

## 254　自然语言请求怎样变成接口调用链？

**AI 参考回答**　识别意图与实体，匹配接口契约，补齐和校验参数，按依赖执行并把回执转换为用户结果。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 255　异构业务接口的适配层怎么实现？

**AI 参考回答**　使用统一请求与响应模型，各适配器负责字段映射、鉴权、错误转换及版本兼容。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 256　大量历史记录怎样导出而不拖慢在线请求？

**AI 参考回答**　异步创建导出任务，按游标分批读取并流式写文件，完成后提供限时下载链接。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 276　业务接入 Agent，直接改 API 还是用 MCP 配置？

**AI 参考回答**　高耦合业务逻辑保留在服务内，多客户端通用能力可通过 MCP 暴露。两种入口共用鉴权。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 277　视频异步处理完成后如何通知用户？

**AI 参考回答**　提交时返回任务 ID，完成后推送状态事件。断线后允许通过任务 ID 查询结果。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 278　视频分片上传怎样支持断点续传？

**AI 参考回答**　为文件建立上传会话，逐片记录编号和校验结果。重连只传缺失分片，合并前校验完整性。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 279　Redis 中的上传记录是否需要过期时间？

**AI 参考回答**　按最长可恢复时间设置 TTL，活跃上传续期。超时后清理临时分片并允许重新开始。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 296　回测长任务如何异步执行？

**AI 参考回答**　冻结数据与策略版本，提交作业返回 ID。后台分段执行、保存检查点，完成后发布报告。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 304　多渠道消息分发器怎样工作？

**AI 参考回答**　验证渠道身份，把消息转成统一事件，按会话排序与去重，处理后经原渠道适配器回复。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 305　接入交互方式不同的新渠道，怎样扩展架构？

**AI 参考回答**　把文本、卡片、流式能力声明为渠道特性，统一业务事件，不支持的交互提供兼容视图。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 306　渠道异常断开时如何避免消息丢失？

**AI 参考回答**　持久化接收游标，退避重连并补拉缺口。源端不支持重放时明确提示并执行对账。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 307　会话锁应该锁到什么粒度？

**AI 参考回答**　以租户和会话 ID 作为键，只保护状态迁移。模型调用期间释放锁，写回时核对版本。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 308　会话缓冲窗口设成 60 秒，如何证明合理？

**AI 参考回答**　对照不同窗口下的消息合并准确率、用户等待时长和误合并率，按渠道调整。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 328　怎样定位和修复流式响应的 Bug？

**AI 参考回答**　保存原始事件序列，模拟分片、断连和乱序，逐层对比服务端发送、代理缓冲和客户端解析。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 344　日均十万任务，每次五个 200ms 工具和一次 800ms 推理，需要多大并发？

**AI 参考回答**　串行耗时约 1.8 秒，平均每秒 1.16 次，平均在途约 2.08。容量还要按峰值、排队目标和配额压测。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 452　Agent 部署和监控与传统 API 有哪些差异？

**AI 参考回答**　长任务需要调度与恢复，同时追踪模型版本、工具路径、用量和完成结果，不能只监控 HTTP 成功率。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 455　长链路 Agent 如何用 Trace ID 跨服务追踪？

**AI 参考回答**　入口生成并沿 HTTP 和消息头传播追踪上下文，各次模型与工具调用创建独立 Span，重试带序号。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 461　工具参数分段到达前端，怎样拼接和处理断流？

**AI 参考回答**　按调用 ID 和序号分别缓存增量，结束信号到达后才解析校验。断流时显示未完成，禁止执行半截参数。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 462　消息队列返回结果怎样对应到原始请求？

**AI 参考回答**　提交时生成关联 ID，结果事件带回同一 ID，服务端更新任务并通知订阅者，避免频繁轮询。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 463　多用户共享工具时，限流和限制并发有什么差异？

**AI 参考回答**　按用户与工具维度用令牌桶限制单位时间请求量，再用带租约的信号量限制同时在途数量。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 466　SQL 已经很快，接口仍慢，接下来查哪里？

**AI 参考回答**　分解连接池排队、查询次数、远程服务、序列化与网络耗时，重点检查串行依赖和大响应体。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964154737593425920?sourceSSR=post)

## 471　FastAPI 的异步接口如何处理并发？

**AI 参考回答**　协程在等待异步 I/O 时交还事件循环。同步阻塞操作要移出循环，CPU 密集任务可用进程。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 472　Python 类中 __new__、__init__ 与 super() 有什么关系？

**AI 参考回答**　__new__ 创建实例，__init__ 初始化实例，super() 依方法解析顺序委托下一个实现。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)
