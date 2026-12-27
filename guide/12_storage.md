# 数据库与中间件 · 37 题

[专题目录](README.md) · [面经来源](sources.md)

## 367　MySQL 索引为什么常用 B+ 树？

**AI 参考回答**　内部节点只存键和指针，扇出大、树高低。叶子按序连接，适合范围扫描。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 368　哪些写法容易让查询用不上预期索引？

**AI 参考回答**　索引列被函数包裹、隐式转换或缺少联合索引前导列时可能无法高效定位，用 EXPLAIN 核实。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 369　怎样区分缓存穿透、击穿和雪崩？

**AI 参考回答**　穿透查不存在的键，用空值缓存。击穿是热点过期，用请求合并。雪崩是大量失效，用错峰与限流。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 370　RocketMQ 消息积压怎样排查和处理？

**AI 参考回答**　看各队列积压与消费耗时，检查异常重试、下游限流和消费并行度，先修瓶颈再扩容。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 371　InnoDB 的回表是什么，何时可避免？

**AI 参考回答**　二级索引命中后再用主键查聚簇索引。所需列已被二级索引覆盖时可避免。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

## 372　数据库怎样实现 CAS 更新？

**AI 参考回答**　更新条件包含主键和旧版本，成功时递增版本。受影响行数为零时重读并处理冲突。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 373　Redis 令牌桶怎样实现？

**AI 参考回答**　保存剩余令牌和上次补充时间，用原子脚本按经过时间补充至容量上限，再判断能否扣减。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

## 374　Redis 和 MySQL 怎样维持一致性？

**AI 参考回答**　事务提交后失效缓存，失败重试并用变更日志补偿。要求强一致的读路径直接读权威存储。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 375　支付超时自动取消如何防止误关已付订单？

**AI 参考回答**　延迟任务先核对渠道状态，再按待支付状态条件更新。并发成功时走对账和补偿。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 376　令牌桶和漏桶怎样选择？

**AI 参考回答**　令牌桶允许容量内突发，漏桶平滑输出。按下游能否承受短时峰值选取。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 377　限流、熔断、降级分别在保护什么？

**AI 参考回答**　限流限制进入量，熔断暂停对持续故障依赖的调用，降级以较低能力维持核心服务。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 378　脏读、不可重复读与幻读有什么区别？

**AI 参考回答**　分别是读到未提交值、同一行重读值变化、同一条件重查所见行集合变化。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 379　InnoDB 的间隙锁有什么作用？

**AI 参考回答**　在特定隔离级别的锁定读等场景限制向索引间隙插入，防止范围内出现新记录。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 380　如何优化一条执行慢的 SQL？

**AI 参考回答**　先看执行计划、扫描行数和锁等待，再调整索引、连接顺序或访问方式，用相同参数复测。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 381　MySQL 主从复制的核心流程是什么？

**AI 参考回答**　源库记录 binlog，副本拉取写入 relay log，再由应用线程重放事务。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 382　视频处理为什么用 RocketMQ？

**AI 参考回答**　耗时作业与上传请求解耦，支持削峰与重试。消费者需幂等，并监控积压和死信。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 383　视频处理任务怎样设计幂等键？

**AI 参考回答**　将租户、资源版本、处理类型和配置版本组合成业务键，重复投递复用结果，重处理显式换版本。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 384　怎样保证秒杀用户一人一单？

**AI 参考回答**　原子检查资格与库存，数据库对活动和用户组合加唯一约束，重复请求返回已有订单。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 385　Redis 预扣成功但消息发送失败怎么办？

**AI 参考回答**　先持久化可重放的预留记录，按业务键重投；过期时确认未成单，再幂等释放库存。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 386　异步落库发现库存不足，用户却看到成功怎么办？

**AI 参考回答**　预扣只展示处理中，落库后才确认成功。失败时撤销预留、通知用户并对账。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 387　RabbitMQ 的交换机有哪些常见类型？

**AI 参考回答**　direct 按键精确路由，topic 按模式匹配，fanout 广播，headers 根据头字段匹配。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 388　Kafka 为什么能提供高吞吐？

**AI 参考回答**　顺序追加、批量压缩和页缓存降低开销，分区支持并行，适用路径可减少数据拷贝。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 389　行情曲线与关系数据为什么分别选 ClickHouse 和 Neo4j？

**AI 参考回答**　前者列式扫描适合时序聚合，后者适合关系遍历。按查询模式评估维护两套系统的代价。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 390　怎样通过 binlog 保持缓存更新？

**AI 参考回答**　订阅已提交变更，按主键删除或更新缓存，维护消费位点，处理重复和乱序，监控延迟。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 391　多实例重复拉取相同数据怎么处理？

**AI 参考回答**　按数据源和时间窗分配唯一任务，租约限制同时执行，写入端用业务唯一键去重。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 392　消息积压时为何增加消费者可能无效？

**AI 参考回答**　可并行分区不足、同键要求顺序或下游连接池已满时，增加实例只会扩大竞争。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 393　Redis 的 RDB 与 AOF 如何取舍？

**AI 参考回答**　RDB 保存时间点快照，适合恢复大数据集。AOF 记录写操作，丢失窗口取决于刷盘策略。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 394　联合索引的最左匹配原则是什么？

**AI 参考回答**　复合键按列顺序排序，连续的前导约束便于缩小扫描区间，范围条件后的列仍可能参与过滤。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 395　表上的索引越多越好吗？

**AI 参考回答**　每个索引占用存储并增加写入维护成本，结合真实查询和使用统计移除冗余项。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 396　等值、范围、倒序同时存在，怎样设计联合索引？

**AI 参考回答**　等值列优先。比较后接范围列减少扫描与后接排序列支持提前停止，按选择性和 LIMIT 实测。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 447　B 树与 B+ 树的节点组织有何差别？

**AI 参考回答**　B 树内部节点可存记录，B+ 树数据集中在叶子，内部节点主要导航，叶子通常有序链接。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 448　何时用行锁，何时考虑表锁？

**AI 参考回答**　小范围事务优先细粒度行锁，独占式批处理才考虑表级协调。实际锁范围还受索引和隔离级别影响。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 449　分布式唯一 ID 如果还要求递增，如何实现？

**AI 参考回答**　趋势递增可用时间戳、节点号与序列号组合。严格全局递增要经过统一排序点，需权衡可用性。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 450　Agent 跨多个业务服务时怎样在 Saga 和 TCC 间选？

**AI 参考回答**　有自然补偿动作可用 Saga。资源支持预留、确认与取消时可用 TCC，二者都要处理重复回调。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 465　MySQL 的 redo、undo 和 binlog 各负责什么？

**AI 参考回答**　redo 用于崩溃恢复，undo 支持回滚和历史版本读取，binlog 记录逻辑变更用于复制与恢复。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 476　MySQL 有 Buffer Pool，为什么 Redis 仍可能更快？

**AI 参考回答**　命中内存只省去磁盘读取。还要比较协议、查询执行、事务和数据结构成本，结论以相同负载实测为准。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

## 477　MQ 如何实现端到端业务效果只发生一次？

**AI 参考回答**　生产侧用事务发件箱防丢，消费侧把去重和业务写入放在同一事务。外部操作还需要幂等接口。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)
