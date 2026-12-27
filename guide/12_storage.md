# 数据库与中间件 · 71 题

[专题目录](README.md) · [面经来源](sources.md)

## 367　MySQL 索引为什么常用 B+ 树？

**AI 参考回答**　内部节点只存键和指针，扇出大、树高低。叶子按序连接，适合范围扫描。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 368　哪些写法容易让查询用不上预期索引？

**AI 参考回答**　索引列被函数包裹、隐式转换或缺少联合索引前导列时可能无法高效定位，用 EXPLAIN 核实。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 369　怎样区分缓存穿透、击穿和雪崩？

**AI 参考回答**　穿透查不存在的键，用空值缓存。击穿是热点过期，用请求合并。雪崩是大量失效，用错峰与限流。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 370　RocketMQ 消息积压怎样排查和处理？

**AI 参考回答**　看各队列积压与消费耗时，检查异常重试、下游限流和消费并行度，先修瓶颈再扩容。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 371　InnoDB 的回表是什么，何时可避免？

**AI 参考回答**　二级索引命中后再用主键查聚簇索引。所需列已被二级索引覆盖时可避免。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

## 372　数据库怎样实现 CAS 更新？

**AI 参考回答**　更新条件包含主键和旧版本，成功时递增版本。受影响行数为零时重读并处理冲突。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 373　Redis 令牌桶怎样实现？

**AI 参考回答**　保存剩余令牌和上次补充时间，用原子脚本按经过时间补充至容量上限，再判断能否扣减。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

## 374　Redis 和 MySQL 怎样维持一致性？

**AI 参考回答**　事务提交后失效缓存，失败重试并用变更日志补偿。要求强一致的读路径直接读权威存储。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 375　支付超时自动取消如何防止误关已付订单？

**AI 参考回答**　延迟任务先核对渠道状态，再按待支付状态条件更新。并发成功时走对账和补偿。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 376　令牌桶和漏桶怎样选择？

**AI 参考回答**　令牌桶允许容量内突发，漏桶平滑输出。按下游能否承受短时峰值选取。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 377　限流、熔断、降级分别在保护什么？

**AI 参考回答**　限流限制进入量，熔断暂停对持续故障依赖的调用，降级以较低能力维持核心服务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 378　脏读、不可重复读与幻读有什么区别？

**AI 参考回答**　分别是读到未提交值、同一行重读值变化、同一条件重查所见行集合变化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 379　InnoDB 的间隙锁有什么作用？

**AI 参考回答**　在特定隔离级别的锁定读等场景限制向索引间隙插入，防止范围内出现新记录。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 380　如何优化一条执行慢的 SQL？

**AI 参考回答**　先看执行计划、扫描行数和锁等待，再调整索引、连接顺序或访问方式，用相同参数复测。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 381　MySQL 主从复制的核心流程是什么？

**AI 参考回答**　源库记录 binlog，副本拉取写入 relay log，再由应用线程重放事务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 382　视频处理为什么用 RocketMQ？

**AI 参考回答**　耗时作业与上传请求解耦，支持削峰与重试。消费者需幂等，并监控积压和死信。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 383　视频处理任务怎样设计幂等键？

**AI 参考回答**　将租户、资源版本、处理类型和配置版本组合成业务键，重复投递复用结果，重处理显式换版本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 384　怎样保证秒杀用户一人一单？

**AI 参考回答**　原子检查资格与库存，数据库对活动和用户组合加唯一约束，重复请求返回已有订单。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 385　Redis 预扣成功但消息发送失败怎么办？

**AI 参考回答**　先持久化可重放的预留记录，按业务键重投；过期时确认未成单，再幂等释放库存。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 386　异步落库发现库存不足，用户却看到成功怎么办？

**AI 参考回答**　预扣只展示处理中，落库后才确认成功。失败时撤销预留、通知用户并对账。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 387　RabbitMQ 的交换机有哪些常见类型？

**AI 参考回答**　direct 按键精确路由，topic 按模式匹配，fanout 广播，headers 根据头字段匹配。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 388　Kafka 为什么能提供高吞吐？

**AI 参考回答**　顺序追加、批量压缩和页缓存降低开销，分区支持并行，适用路径可减少数据拷贝。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 389　行情曲线与关系数据为什么分别选 ClickHouse 和 Neo4j？

**AI 参考回答**　前者列式扫描适合时序聚合，后者适合关系遍历。按查询模式评估维护两套系统的代价。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 390　怎样通过 binlog 保持缓存更新？

**AI 参考回答**　订阅已提交变更，按主键删除或更新缓存，维护消费位点，处理重复和乱序，监控延迟。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 391　多实例重复拉取相同数据怎么处理？

**AI 参考回答**　按数据源和时间窗分配唯一任务，租约限制同时执行，写入端用业务唯一键去重。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 392　消息积压时为何增加消费者可能无效？

**AI 参考回答**　可并行分区不足、同键要求顺序或下游连接池已满时，增加实例只会扩大竞争。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 393　Redis 的 RDB 与 AOF 如何取舍？

**AI 参考回答**　RDB 保存时间点快照，适合恢复大数据集。AOF 记录写操作，丢失窗口取决于刷盘策略。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 394　联合索引的最左匹配原则是什么？

**AI 参考回答**　复合键按列顺序排序，连续的前导约束便于缩小扫描区间，范围条件后的列仍可能参与过滤。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 395　表上的索引越多越好吗？

**AI 参考回答**　每个索引占用存储并增加写入维护成本，结合真实查询和使用统计移除冗余项。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 396　等值、范围、倒序同时存在，怎样设计联合索引？

**AI 参考回答**　等值列优先。比较后接范围列减少扫描与后接排序列支持提前停止，按选择性和 LIMIT 实测。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 447　B 树与 B+ 树的节点组织有何差别？

**AI 参考回答**　B 树内部节点可存记录，B+ 树数据集中在叶子，内部节点主要导航，叶子通常有序链接。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 448　何时用行锁，何时考虑表锁？

**AI 参考回答**　小范围事务优先细粒度行锁，独占式批处理才考虑表级协调。实际锁范围还受索引和隔离级别影响。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 449　分布式唯一 ID 如果还要求递增，如何实现？

**AI 参考回答**　趋势递增可用时间戳、节点号与序列号组合。严格全局递增要经过统一排序点，需权衡可用性。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 450　Agent 跨多个业务服务时怎样在 Saga 和 TCC 间选？

**AI 参考回答**　有自然补偿动作可用 Saga。资源支持预留、确认与取消时可用 TCC，二者都要处理重复回调。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 465　MySQL 的 redo、undo 和 binlog 各负责什么？

**AI 参考回答**　redo 用于崩溃恢复，undo 支持回滚和历史版本读取，binlog 记录逻辑变更用于复制与恢复。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 476　MySQL 有 Buffer Pool，为什么 Redis 仍可能更快？

**AI 参考回答**　命中内存只省去磁盘读取。还要比较协议、查询执行、事务和数据结构成本，结论以相同负载实测为准。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

## 477　MQ 如何实现端到端业务效果只发生一次？

**AI 参考回答**　生产侧用事务发件箱防丢，消费侧把去重和业务写入放在同一事务。外部操作还需要幂等接口。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

## 545　分库分表后如何避免读扩散？

**AI 参考回答**　选择贴近主查询的分片键。非分片键查询可用映射表定位，避免每次广播到全部分片。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

## 546　短链访问集中导致分片倾斜怎么办？

**AI 参考回答**　区分存储倾斜和访问热点。散列分布短码，热点读由多级缓存承担，持续监控各分片负载。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

## 557　Redis 为什么使用混合持久化？

**AI 参考回答**　以快照作为加载基线，再重放较少的增量日志，兼顾恢复时间与写入持久性。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

## 558　RDB 后台保存为什么要 fork？

**AI 参考回答**　子进程利用写时复制读取一致视图，父进程继续服务。要评估 fork 停顿和高写入时的额外内存。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

## 559　Redis 大 Key 与热 Key 有何不同？

**AI 参考回答**　大 Key 的单次读写或删除成本高，热 Key 的访问量集中。分别从拆分数据和分散访问入手。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

## 560　如何找到 Redis 里的热 Key？

**AI 参考回答**　在客户端或代理采样按键统计请求量，结合分片负载和 LFU 频率信息核实，避免全量日志拖慢服务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

## 561　发现热点数据后如何减少打到同一分片的请求？

**AI 参考回答**　用进程内短时缓存、合并并发回源，读多写少时分散副本读取，并明确可接受的陈旧时间。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

## 562　Sentinel 和 Cluster 的主要差别是什么？

**AI 参考回答**　Sentinel 管理主从故障转移，不自动分片。Cluster 用哈希槽分布数据，能横向扩展但有跨槽限制。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

## 563　Redis 主节点故障时两种模式怎样恢复？

**AI 参考回答**　Sentinel 协调选举并提升副本，客户端重查地址。Cluster 中相应分片副本争取投票后接管槽位。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

## 577　Redisson Watchdog 如何防止锁提前失效？

**AI 参考回答**　启用看门狗时，客户端在仍持锁期间定期续期。长停顿可能错过续租，写入端仍需校验所有权。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

## 588　Flink 算子出现瓶颈怎么优化？

**AI 参考回答**　沿反压方向找最慢节点，检查数据倾斜、状态大小和外部 I/O，再调整并行度、分区与批处理。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

## 589　Flink 故障恢复怎样避免重复写入？

**AI 参考回答**　从一致检查点恢复状态和源位点，接收端使用事务提交或业务键去重，单靠检查点无法约束外部系统。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

## 590　Elasticsearch 索引映射如何设计？

**AI 参考回答**　先按查询形态选择分词文本、精确关键词、数值和向量字段，再结合分片规模和更新频率压测。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

## 591　Redis 分片后怎样避免多键操作跨槽失败？

**AI 参考回答**　需要原子访问的相关键使用相同哈希标签，其他操作按槽拆开。避免把所有业务压到一个槽。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

## 612　RabbitMQ 从生产到消费如何降低丢消息风险？

**AI 参考回答**　启用发布确认与不可路由处理，配置持久化或复制队列，消费者提交业务后手动确认并支持重复投递。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里国际 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-international-ai-app-947565026150211584/)

## 634　PostgreSQL 常见索引各适合什么数据？

**AI 参考回答**　B-tree 适合等值与范围，GIN 适合多值包含，GiST 支持空间等扩展类型，BRIN 适合物理有序的大表。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 643　索引为 (a,b)，查询写成 b 等值再 a 等值会失效吗？

**AI 参考回答**　通常不会。优化器可以重排 AND 条件，关键是索引列和比较方式能否形成有效范围。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-fullstack-956307223804682240/)

## 644　怎样实现可重入分布式锁？

**AI 参考回答**　保存所有者和重入计数，同一所有者加锁递增，解锁递减至零才释放。操作原子化并处理租约失效。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-fullstack-956307223804682240/)

## 645　MVCC 和乐观锁分别解决什么并发问题？

**AI 参考回答**　MVCC 让读操作看到符合快照的版本，乐观锁检测提交时的写冲突，不能靠快照自动保护业务更新。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 646　RocketMQ 和 Kafka 选型时看什么？

**AI 参考回答**　按有序范围、延迟投递、流式消费、回放、事务语义和团队运维经验对照目标版本，使用真实流量压测。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 668　Outbox 的消息能保证只发送一次吗？

**AI 参考回答**　数据库提交和消息确认之间仍有崩溃窗口。用稳定事件 ID、幂等消费与失败补偿实现业务去重。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

## 710　ES 写入后，为什么可搜索和持久化是两件事？

**AI 参考回答**　refresh 打开新段供搜索，translog 帮助崩溃恢复，flush 提交 Lucene 数据并切换日志代。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 711　聊天消息的 seq 为什么可以只在会话内递增？

**AI 参考回答**　客户端通常只需会话内排序和补洞。以会话 ID 与序号建唯一索引，避免全局发号热点。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 712　revision 字段怎样防止并发覆盖？

**AI 参考回答**　更新条件带旧版本并原子递增，影响零行表示版本过期，重新读取后合并或拒绝。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 713　Redis Lua 用于抢红包有什么局限？

**AI 参考回答**　检查与扣减可原子执行，但长脚本阻塞其他命令，跨槽键受限，脚本报错也不会自动回滚已执行的写入。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

## 718　百万用户的记忆表如何设计，什么时候分片？

**AI 参考回答**　用租户、用户、时间建组合索引，向量关联记忆 ID。依据容量增长和单节点压测决定分片时机。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/moubandaoti-ai-agent-first-952128712667901952/)

## 762　低基数字段在什么条件下值得建索引？

**AI 参考回答**　少数值只匹配极小比例记录，或可和其他列形成覆盖索引时可能有效，用实际执行计划验证。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

## 768　数据库更新成功但缓存删除失败如何补救？

**AI 参考回答**　把失效事件和业务更新写入同一事务，异步重试删除，监控积压并设置过期时间。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

## 769　删缓存重试成功后，旧查询又把过期值写回怎么办？

**AI 参考回答**　保留独立版本水位，回填时原子检查版本，拒绝旧值。严格一致的读直接查主库。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

## 815　InnoDB 的 UPDATE 命中不同索引时如何加锁？

**AI 参考回答**　可重复读下唯一键等值命中常用记录锁，非唯一范围扫描可能加临键锁。缺少合适索引会扩大锁定范围。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 816　B+ 树叶子页双向连接对范围查询有什么好处？

**AI 参考回答**　首次定位后能沿相邻页正向或反向扫描，避免每取下一页都从根节点重新查找。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 817　AOF 开启后哪些情况下仍可能丢数据？

**AI 参考回答**　写入操作系统缓存后尚未刷盘就断电，最近写入可能丢失。风险窗口受刷盘策略和磁盘状态影响。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 842　MVCC 如何把同一行的多个历史版本连起来？

**AI 参考回答**　InnoDB 记录带事务 ID 和回滚指针，通过 undo 日志重建旧版本，按 Read View 判断可见性。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-second-round-944286343738257408/)

## 930　百亿级商品的增删改查如何设计表与索引？

**AI 参考回答**　按商品 ID 分片，主表存通用字段，扩展属性分离。搜索用异步索引，删除通过版本标记同步。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-cloud-ai-application-first-round-2913841/)
