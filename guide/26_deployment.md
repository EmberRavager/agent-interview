# 部署与可观测性 · 15 题

[专题目录](README.md) · [面经来源](sources.md)

## 094　告警系统用定时轮询还是消息队列触发？

**AI 参考回答**　上游只能查询时轮询易接入，但存在延迟和空查。消息队列适合实时事件和削峰，需要处理重复、积压与丢失补偿。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 095　轮询任务增长后，如何避免同时触发造成压力？

**AI 参考回答**　按任务 ID 分片并错开触发时间，每批限制并发。监控队列延迟和下游负载，必要时降低低优先级任务频率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 165　如何在消息积压恶化前发现问题？

**AI 参考回答**　监测生产与消费速率差、最老未消费消息年龄及各分区滞后量，按持续时间告警。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 179　CPU 利用率低为何系统仍然很慢？

**AI 参考回答**　检查 I/O 等待、锁竞争和连接池排队。根据阻塞位置优化并发或缩短临界区。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

## 181　如何排查 CPU 突然打满？

**AI 参考回答**　先定位进程与线程，再采样热点栈，对齐请求量、GC 和发布变化，复测定位出的热点。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

## 344　日均十万任务，每次五个 200ms 工具和一次 800ms 推理，需要多大并发？

**AI 参考回答**　串行耗时约 1.8 秒，平均每秒 1.16 次，平均在途约 2.08。容量还要按峰值、排队目标和配额压测。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 452　Agent 部署和监控与传统 API 有哪些差异？

**AI 参考回答**　长任务需要调度与恢复，同时追踪模型版本、工具路径、用量和完成结果，不能只监控 HTTP 成功率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 455　长链路 Agent 如何用 Trace ID 跨服务追踪？

**AI 参考回答**　入口生成并沿 HTTP 和消息头传播追踪上下文，各次模型与工具调用创建独立 Span，重试带序号。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 466　SQL 已经很快，接口仍慢，接下来查哪里？

**AI 参考回答**　分解连接池排队、查询次数、远程服务、序列化与网络耗时，重点检查串行依赖和大响应体。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964154737593425920?sourceSSR=post)

## 667　浏览器进程池复用如何避免用户数据串用？

**AI 参考回答**　按任务创建隔离上下文，结束时关闭并清理下载文件，监控进程内存，定期回收异常实例。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

## 705　向量化 P50 很快，P95 很慢，怎么查？

**AI 参考回答**　按输入长度和批次分桶，把排队、推理、网络和重试分别计时，回看慢请求的轨迹。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

## 809　配置中心不可用时如何保证服务仍能启动？

**AI 参考回答**　本地保留最近校验过的配置及版本，启动失败时按允许的有效期加载，敏感策略无法确认则关闭相关能力。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

## 841　诊断线上指标异常时怎样避免诊断本身拖慢服务？

**AI 参考回答**　先看已有遥测，在少数实例短时采样，限制采集频率和开销，设置自动停止条件。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-second-round-944286343738257408/)

## 870　座舱 Agent 如何做 OTA 版本管理和回退？

**AI 参考回答**　绑定模型、提示、工具与车型兼容矩阵，按车队分批发布，监控关键指令回退并保留可恢复的旧包。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 951　调用大模型 API 失败，从哪些层面定位？

**AI 参考回答**　先取请求 ID 和错误码，核查网络、鉴权、配额、上下文长度及请求格式，再用最小请求复现。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)
