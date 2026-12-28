# 数据库与中间件 · 71 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 21 题](#easy) → [中等 · 25 题](#medium) → [困难 · 25 题](#hard)

<a name="easy"></a>

## 简单 · 21 题

### 367　MySQL 索引为什么常用 B+ 树？

**简单 · AI 参考回答**　**B+ 树用较少的页访问完成定位，又能沿叶子页高效地读取连续范围。**

InnoDB 的 B+ 树内部页主要存分隔键和子页指针，同样大小的页能容纳更多分支。叶页按键有序连接，范围查询只需定位起点后顺序扫描。主键很宽会增加二级索引开销。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 索引页](https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html)
- 开源实现　[InnoDB B 树游标](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/btr/btr0cur.cc)
- 论文与评测　[InnoDB 索引测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-index.test)（测试选读）对照索引增删和数据访问。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 369　怎样区分缓存穿透、击穿和雪崩？

**简单 · AI 参考回答**　**看回源压力来自哪里，穿透查的是不存在的数据，击穿集中在一个热点，雪崩涉及大量缓存同时失效。**

穿透查不存在的键，用空值缓存。击穿是热点过期，用请求合并。雪崩是大量失效，用错峰与限流。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[Redis 淘汰与 LFU](https://github.com/redis/redis/blob/unstable/src/evict.c)
- 论文与评测　[Redis 内存测试](https://github.com/redis/redis/blob/unstable/tests/unit/maxmemory.tcl)（测试选读）可以对照容量限制和淘汰策略，热点仍需测访问分布。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 371　InnoDB 的回表是什么，何时可避免？

**简单 · AI 参考回答**　**回表是用二级索引查到的主键再访问聚簇索引，查询所需列被索引覆盖时通常能省掉这一步。**

二级索引叶子带主键，缺列时用主键再查聚簇索引。覆盖索引可省去取列的回表，遇到需要核对旧版本可见性的情况，InnoDB 仍可能访问聚簇记录。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL 聚簇及二级索引](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html)
- 开源实现　[InnoDB B 树游标](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/btr/btr0cur.cc)
- 论文与评测　[InnoDB 索引测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-index.test)（测试选读）对照索引增删和数据访问。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

### 376　令牌桶和漏桶怎样选择？

**简单 · AI 参考回答**　**允许短时突发选令牌桶，下游要求平稳流出时可用漏桶整形。**

令牌桶按速率补充令牌，攒下的令牌允许短时突发。排队式漏桶按近似固定速率放行，队满时拒绝。下游怕尖峰时选平滑输出，允许突发且用户不愿等待时优先考虑令牌桶。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/)
- 开源实现　[Redis Lua](https://github.com/redis/redis/blob/7.2/src/eval.c)
- 论文与评测　[Redis 脚本测试](https://github.com/redis/redis/blob/unstable/tests/unit/scripting.tcl)（测试选读）覆盖脚本调用、报错和键访问。
- 国内开发实践　[Sentinel 流量控制](https://sentinelguard.io/zh-cn/docs/flow-control.html)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 377　限流、熔断、降级分别在保护什么？

**简单 · AI 参考回答**　**限流保护入口容量，熔断避免故障沿依赖传播，降级在资源不足时保住核心功能。**

限流限制进入量，熔断暂停对持续故障依赖的调用，降级以较低能力维持核心服务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[Sentinel 流控](https://github.com/alibaba/Sentinel/blob/master/sentinel-core/src/main/java/com/alibaba/csp/sentinel/slots/block/flow/FlowRuleChecker.java)
- 论文与评测　[Sentinel 限流测试](https://github.com/alibaba/Sentinel/blob/master/sentinel-core/src/test/java/com/alibaba/csp/sentinel/slots/block/flow/FlowRuleCheckerTest.java)（测试选读）核对流量策略与流量统计。
- 国内开发实践　[Sentinel 流量控制](https://sentinelguard.io/zh-cn/docs/flow-control.html)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 378　脏读、不可重复读与幻读有什么区别？

**简单 · AI 参考回答**　**脏读读到了未提交数据，不可重复读关注同一行的值变化，幻读关注同一条件命中的行集合变化。**

脏读是读到其他事务尚未提交的值。不可重复读是同一事务两次读同一行，因他人提交更新而得到不同结果。幻读关注同一条件重查时符合条件的行集合发生变化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 隔离](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html)
- 开源实现　[InnoDB 读视图](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/read/read0read.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[JavaGuide MVCC](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/innodb-implementation-of-mvcc.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 381　MySQL 主从复制的核心流程是什么？

**简单 · AI 参考回答**　**主从复制的主线是源库记录变更、副本拉取日志并在本地重放。**

源库记录 binlog，副本拉取写入 relay log，再由应用线程重放事务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL 复制线程](https://dev.mysql.com/doc/refman/8.4/en/replication-threads.html)
- 开源实现　[MySQL binlog](https://github.com/mysql/mysql-server/blob/8.0/sql/binlog.cc)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[JavaGuide 日志](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-logs.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 382　视频处理为什么用 RocketMQ？

**简单 · AI 参考回答**　**RocketMQ 能让上传请求快速返回，再由后台按处理能力消化耗时的视频任务。**

耗时作业与上传请求解耦，支持削峰与重试。消费者需幂等，并监控积压和死信。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RocketMQ 普通消息](https://rocketmq.apache.org/docs/featureBehavior/01normalmessage/)
- 开源实现　[RocketMQ PushConsumer](https://github.com/apache/rocketmq/blob/develop/client/src/main/java/org/apache/rocketmq/client/consumer/DefaultMQPushConsumer.java)
- 论文与评测　[RocketMQ 消费测试](https://github.com/apache/rocketmq/blob/develop/client/src/test/java/org/apache/rocketmq/client/consumer/DefaultMQPushConsumerTest.java)（测试选读）检查消费参数与订阅，积压原因需要线上指标。
- 国内开发实践　[RocketMQ 实践](https://github.com/apache/rocketmq/blob/develop/docs/cn/best_practice.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 387　RabbitMQ 的交换机有哪些常见类型？

**简单 · AI 参考回答**　**direct 按键精确路由，topic 按模式匹配，fanout 广播，headers 根据头字段匹配。**

比如订单创建后，所有订阅方都要收到事件可选 fanout，只有订阅某类订单的队列才应收到时可用 topic。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RabbitMQ AMQP](https://www.rabbitmq.com/tutorials/amqp-concepts)
- 开源实现　[RabbitMQ channel](https://github.com/rabbitmq/rabbitmq-server/blob/main/deps/rabbit/src/rabbit_channel.erl)
- 论文与评测　[RabbitMQ Routing 测试](https://github.com/rabbitmq/rabbitmq-server/blob/main/deps/rabbit/test/routing_SUITE.erl)（测试选读）检查绑定与路由。
- 国内开发实践　[JavaGuide 消息队列](https://github.com/Snailclimb/JavaGuide/blob/main/docs/high-performance/message-queue/message-queue.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 393　Redis 的 RDB 与 AOF 如何取舍？

**简单 · AI 参考回答**　**RDB 适合保留周期快照，AOF 适合缩短故障时可能丢失的数据时间窗口，两者可以并用。**

RDB 保存时间点快照，适合恢复大数据集。AOF 记录写操作，丢失窗口取决于刷盘策略。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 持久化](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
- 开源实现　[Redis AOF](https://github.com/redis/redis/blob/unstable/src/aof.c)
- 论文与评测　[Redis AOF 测试](https://github.com/redis/redis/blob/unstable/tests/integration/aof.tcl)（测试选读）覆盖追加文件加载、损坏及恢复。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 394　联合索引的最左匹配原则是什么？

**简单 · AI 参考回答**　**复合键按列顺序排序，连续的前导约束便于缩小扫描区间，范围条件后的列仍可能参与过滤。**

例如索引 (店铺, 日期, 金额) 先按店铺排，再在店内按日期排。只给日期时，各家店同一天的记录分散在不同区间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL 组合索引](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html)
- 开源实现　[MySQL 范围优化](https://github.com/mysql/mysql-server/blob/8.4/sql/range_optimizer/range_analysis.cc)
- 论文与评测　[MySQL 范围优化器测试](https://github.com/mysql/mysql-server/blob/8.4/unittest/gunit/opt_range-t.cc)（测试选读）检查条件的范围构建及组合行为。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 395　表上的索引越多越好吗？

**简单 · AI 参考回答**　**索引值得保留的条件是它节省的查询成本足以抵消写入和空间开销。**

每个索引占用存储并增加写入维护成本，结合真实查询和使用统计移除冗余项。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL 索引优化](https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html)
- 开源实现　[InnoDB B 树游标](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/btr/btr0cur.cc)
- 论文与评测　[InnoDB 索引测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-index.test)（测试选读）对照索引增删和数据访问。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 447　B 树与 B+ 树的节点组织有何差别？

**简单 · AI 参考回答**　**B 树可以在内部节点存记录，B+ 树把数据记录集中在叶子层，内部节点负责导航。**

B 树内部节点可存记录，B+ 树数据集中在叶子，内部节点主要导航，叶子通常有序链接。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 索引页](https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html)
- 开源实现　[InnoDB B 树游标](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/btr/btr0cur.cc)
- 论文与评测　[InnoDB 索引测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-index.test)（测试选读）对照索引增删和数据访问。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 476　MySQL 有 Buffer Pool，为什么 Redis 仍可能更快？

**简单 · AI 参考回答**　**Buffer Pool 命中省掉了磁盘读取，Redis 的简单键查找还可能少走 SQL 执行和事务处理等环节。**

命中内存只省去磁盘读取。还要比较协议、查询执行、事务和数据结构成本，结论以相同负载实测为准。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC 9111 · HTTP 缓存键和新鲜度](https://www.rfc-editor.org/rfc/rfc9111.html)
- 开源实现　[Redis 淘汰与 LFU](https://github.com/redis/redis/blob/unstable/src/evict.c)
- 论文与评测　[Redis 内存测试](https://github.com/redis/redis/blob/unstable/tests/unit/maxmemory.tcl)（测试选读）可以对照容量限制和淘汰策略，热点仍需测访问分布。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

### 557　Redis 为什么使用混合持久化？

**简单 · AI 参考回答**　开启 RDB 前导的 AOF 重写会先保存一份数据快照，后续写入用增量日志记录。启动时先加载基线再回放增量，省去逐条执行全部历史命令的开销。断电丢失窗口仍取决于刷盘策略。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 持久化](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
- 开源实现　[Redis AOF](https://github.com/redis/redis/blob/unstable/src/aof.c)
- 论文与评测　[Redis AOF 测试](https://github.com/redis/redis/blob/unstable/tests/integration/aof.tcl)（测试选读）覆盖追加文件加载、损坏及恢复。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

### 558　RDB 后台保存为什么要 fork？

**简单 · AI 参考回答**　子进程利用写时复制读取一致视图，父进程继续服务。要评估 fork 停顿和高写入时的额外内存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 持久化](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
- 开源实现　[Redis RDB](https://github.com/redis/redis/blob/unstable/src/rdb.c)
- 论文与评测　[Linux 写时复制自测](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/mm/cow.c)（测试选读）检查映射共享与私有写入的隔离行为。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

### 559　Redis 大 Key 与热 Key 有何不同？

**简单 · AI 参考回答**　大 Key 的单次读写或删除成本高，热 Key 的访问量集中。分别从拆分数据和分散访问入手。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis CLI](https://redis.io/docs/latest/develop/tools/cli/)
- 开源实现　[Redis CLI](https://github.com/redis/redis/blob/unstable/src/redis-cli.c)
- 论文与评测　[Redis 内存测试](https://github.com/redis/redis/blob/unstable/tests/unit/maxmemory.tcl)（测试选读）可以对照容量限制和淘汰策略，热点仍需测访问分布。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

### 562　Sentinel 和 Cluster 的主要差别是什么？

**简单 · AI 参考回答**　Sentinel 管理主从故障转移，不自动分片。Cluster 用哈希槽分布数据，能横向扩展但有跨槽限制。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Cluster](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
- 开源实现　[Redis Cluster 故障恢复](https://github.com/redis/redis/blob/unstable/src/cluster_legacy.c)
- 论文与评测　[Redis 集群测试](https://github.com/redis/redis/blob/unstable/tests/unit/cluster/cli.tcl)（测试选读）检查集群管理命令与槽位。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

### 643　索引为 (a,b)，查询写成 b 等值再 a 等值会失效吗？

**简单 · AI 参考回答**　通常不会。优化器可以重排 AND 条件，关键是索引列和比较方式能否形成有效范围。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL 组合索引](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html)
- 开源实现　[MySQL 范围优化](https://github.com/mysql/mysql-server/blob/8.4/sql/range_optimizer/range_analysis.cc)
- 论文与评测　[MySQL 范围优化器测试](https://github.com/mysql/mysql-server/blob/8.4/unittest/gunit/opt_range-t.cc)（测试选读）检查条件的范围构建及组合行为。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-fullstack-956307223804682240/)

### 711　聊天消息的 seq 为什么可以只在会话内递增？

**简单 · AI 参考回答**　客户端通常只需会话内排序和补洞。以会话 ID 与序号建唯一索引，避免全局发号热点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[LangGraph PostgreSQL · 检查点表与任务写入](https://github.com/langchain-ai/langgraph/blob/main/libs/checkpoint-postgres/langgraph/checkpoint/postgres/base.py)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 712　revision 字段怎样防止并发覆盖？

**简单 · AI 参考回答**　服务端用主键和旧 revision 做更新条件，同时将 revision 加一。若影响 0 行，先确认目标仍存在，再决定合并、重试或向用户报告冲突。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[InnoDB 锁实现](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/lock/lock0lock.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

<a name="medium"></a>

## 中等 · 25 题

### 368　哪些写法容易让查询用不上预期索引？

**中等 · AI 参考回答**　索引列被函数包裹、隐式转换或缺少联合索引前导列时可能无法高效定位，用 EXPLAIN 核实。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
- 开源实现　[MySQL 范围优化](https://github.com/mysql/mysql-server/blob/8.4/sql/range_optimizer/range_analysis.cc)
- 论文与评测　[MySQL 范围优化器测试](https://github.com/mysql/mysql-server/blob/8.4/unittest/gunit/opt_range-t.cc)（测试选读）检查条件的范围构建及组合行为。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 370　RocketMQ 消息积压怎样排查和处理？

**中等 · AI 参考回答**　看各队列积压与消费耗时，检查异常重试、下游限流和消费并行度，先修瓶颈再扩容。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RocketMQ 普通消息](https://rocketmq.apache.org/docs/featureBehavior/01normalmessage/)
- 开源实现　[RocketMQ PushConsumer](https://github.com/apache/rocketmq/blob/develop/client/src/main/java/org/apache/rocketmq/client/consumer/DefaultMQPushConsumer.java)
- 论文与评测　[RocketMQ 消费测试](https://github.com/apache/rocketmq/blob/develop/client/src/test/java/org/apache/rocketmq/client/consumer/DefaultMQPushConsumerTest.java)（测试选读）检查消费参数与订阅，积压原因需要线上指标。
- 国内开发实践　[RocketMQ 实践](https://github.com/apache/rocketmq/blob/develop/docs/cn/best_practice.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 372　数据库怎样实现 CAS 更新？

**中等 · AI 参考回答**　用主键和期望版本作 WHERE 条件，在同一条 UPDATE 中写新值并递增版本。影响 1 行才算成功，0 行要区分记录不存在和并发冲突。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[InnoDB 锁实现](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/lock/lock0lock.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 373　Redis 令牌桶怎样实现？

**中等 · AI 参考回答**　保存剩余令牌和上次补充时间，用原子脚本按经过时间补充至容量上限，再判断能否扣减。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/)
- 开源实现　[Redis Lua](https://github.com/redis/redis/blob/7.2/src/eval.c)
- 论文与评测　[Redis 脚本测试](https://github.com/redis/redis/blob/unstable/tests/unit/scripting.tcl)（测试选读）覆盖脚本调用、报错和键访问。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

### 379　InnoDB 的间隙锁有什么作用？

**中等 · AI 参考回答**　在特定隔离级别的锁定读等场景限制向索引间隙插入，防止范围内出现新记录。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 锁](https://dev.mysql.com/doc/refman/8.4/en/innodb-locking.html)
- 开源实现　[InnoDB 锁实现](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/lock/lock0lock.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[JavaGuide MVCC](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/innodb-implementation-of-mvcc.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 380　如何优化一条执行慢的 SQL？

**中等 · AI 参考回答**　先看执行计划、扫描行数和锁等待，再调整索引、连接顺序或访问方式，用相同参数复测。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
- 开源实现　[MySQL 范围优化](https://github.com/mysql/mysql-server/blob/8.4/sql/range_optimizer/range_analysis.cc)
- 论文与评测　[MySQL 范围优化器测试](https://github.com/mysql/mysql-server/blob/8.4/unittest/gunit/opt_range-t.cc)（测试选读）检查条件的范围构建及组合行为。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 383　视频处理任务怎样设计幂等键？

**中等 · AI 参考回答**　将租户、资源版本、处理类型和配置版本组合成业务键，重复投递复用结果，重处理显式换版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 请求令牌、迟到请求与安全重试](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[字节 DeerFlow · 批任务依赖及保守恢复策略](https://github.com/bytedance/deer-flow/blob/main/backend/docs/BATCH_CONTINUATION.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 388　Kafka 为什么能提供高吞吐？

**中等 · AI 参考回答**　顺序追加、批量压缩和页缓存降低开销，分区支持并行，适用路径可减少数据拷贝。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kafka 设计](https://kafka.apache.org/41/design/design/)
- 开源实现　[KafkaProducer](https://github.com/apache/kafka/blob/trunk/clients/src/main/java/org/apache/kafka/clients/producer/KafkaProducer.java)
- 论文与评测　[KafkaProducer 测试](https://github.com/apache/kafka/blob/trunk/clients/src/test/java/org/apache/kafka/clients/producer/KafkaProducerTest.java)（测试选读）检查批量投递与发送异常。
- 国内开发实践　[JavaGuide 消息队列](https://github.com/Snailclimb/JavaGuide/blob/main/docs/high-performance/message-queue/message-queue.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 389　行情曲线与关系数据为什么分别选 ClickHouse 和 Neo4j？

**中等 · AI 参考回答**　前者列式扫描适合时序聚合，后者适合关系遍历。按查询模式评估维护两套系统的代价。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[ClickHouse MergeTree](https://clickhouse.com/docs/engines/table-engines/mergetree-family/mergetree)
- 开源实现　[ClickHouse MergeTree](https://github.com/ClickHouse/ClickHouse/blob/master/src/Storages/MergeTree/MergeTreeData.cpp)
- 论文与评测　[ClickBench](https://github.com/ClickHouse/ClickBench/blob/main/clickhouse/queries.sql)（测试选读）查询覆盖聚合、过滤和排序，图遍历仍需另行对照。
- 国内开发实践　[ClickHouse 中文实践](https://clickhouse.com/docs/zh/engines/table-engines/mergetree-family/mergetree)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 391　多实例重复拉取相同数据怎么处理？

**中等 · AI 参考回答**　按数据源和时间窗分配唯一任务，租约限制同时执行，写入端用业务唯一键去重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[etcd · 租约与原子比较事务](https://etcd.io/docs/v3.6/learning/api/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 392　消息积压时为何增加消费者可能无效？

**中等 · AI 参考回答**　可并行分区不足、同键要求顺序或下游连接池已满时，增加实例只会扩大竞争。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kafka 设计](https://kafka.apache.org/41/design/design/)
- 开源实现　[KafkaProducer](https://github.com/apache/kafka/blob/trunk/clients/src/main/java/org/apache/kafka/clients/producer/KafkaProducer.java)
- 论文与评测　[KafkaProducer 测试](https://github.com/apache/kafka/blob/trunk/clients/src/test/java/org/apache/kafka/clients/producer/KafkaProducerTest.java)（测试选读）检查批量投递与发送异常。
- 国内开发实践　[JavaGuide 消息队列](https://github.com/Snailclimb/JavaGuide/blob/main/docs/high-performance/message-queue/message-queue.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 396　等值、范围、倒序同时存在，怎样设计联合索引？

**中等 · AI 参考回答**　例如按店铺筛选、金额设下限、时间倒序取十条。比较（店铺，金额，时间）先缩小范围和（店铺，时间，金额）按序早停两种方案，用真实分布检查扫描行数与额外排序。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL 组合索引](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html)
- 开源实现　[MySQL 范围优化](https://github.com/mysql/mysql-server/blob/8.4/sql/range_optimizer/range_analysis.cc)
- 论文与评测　[MySQL 范围优化器测试](https://github.com/mysql/mysql-server/blob/8.4/unittest/gunit/opt_range-t.cc)（测试选读）检查条件的范围构建及组合行为。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 448　何时用行锁，何时考虑表锁？

**中等 · AI 参考回答**　小范围事务优先细粒度行锁，独占式批处理才考虑表级协调。实际锁范围还受索引和隔离级别影响。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 锁](https://dev.mysql.com/doc/refman/8.4/en/innodb-locking.html)
- 开源实现　[InnoDB 锁实现](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/lock/lock0lock.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[JavaGuide MVCC](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/innodb-implementation-of-mvcc.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 465　MySQL 的 redo、undo 和 binlog 各负责什么？

**中等 · AI 参考回答**　redo 用于崩溃恢复，undo 支持回滚和历史版本读取，binlog 记录逻辑变更用于复制与恢复。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB redo](https://dev.mysql.com/doc/refman/8.4/en/innodb-redo-log.html)
- 开源实现　[MySQL binlog](https://github.com/mysql/mysql-server/blob/8.0/sql/binlog.cc)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[JavaGuide 日志](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-logs.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 560　如何找到 Redis 里的热 Key？

**中等 · AI 参考回答**　在客户端或代理采样按键统计请求量，结合分片负载和 LFU 频率信息核实，避免全量日志拖慢服务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis CLI](https://redis.io/docs/latest/develop/tools/cli/)
- 开源实现　[Redis CLI](https://github.com/redis/redis/blob/unstable/src/redis-cli.c)
- 论文与评测　[Redis 内存测试](https://github.com/redis/redis/blob/unstable/tests/unit/maxmemory.tcl)（测试选读）可以对照容量限制和淘汰策略，热点仍需测访问分布。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

### 561　发现热点数据后如何减少打到同一分片的请求？

**中等 · AI 参考回答**　用进程内短时缓存、合并并发回源，读多写少时分散副本读取，并明确可接受的陈旧时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google SRE · 过载保护与截止时间](https://sre.google/sre-book/handling-overload/)
- 开源实现　[Redis 淘汰与 LFU](https://github.com/redis/redis/blob/unstable/src/evict.c)
- 论文与评测　[Redis 内存测试](https://github.com/redis/redis/blob/unstable/tests/unit/maxmemory.tcl)（测试选读）可以对照容量限制和淘汰策略，热点仍需测访问分布。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

### 590　Elasticsearch 索引映射如何设计？

**中等 · AI 参考回答**　先按查询形态选择分词文本、精确关键词、数值和向量字段，再结合分片规模和更新频率压测。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic 字段](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/field-data-types)
- 开源实现　[ES 映射](https://github.com/elastic/elasticsearch/blob/main/server/src/main/java/org/elasticsearch/index/mapper/MapperService.java)
- 论文与评测　[ES 映射测试](https://github.com/elastic/elasticsearch/blob/main/server/src/test/java/org/elasticsearch/index/mapper/MapperServiceTests.java)（测试选读）检查映射更新和类型冲突。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

### 591　Redis 分片后怎样避免多键操作跨槽失败？

**中等 · AI 参考回答**　需要原子访问的相关键使用相同哈希标签，其他操作按槽拆开。避免把所有业务压到一个槽。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Cluster](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
- 开源实现　[Redis Cluster 故障恢复](https://github.com/redis/redis/blob/unstable/src/cluster_legacy.c)
- 论文与评测　[Redis 集群测试](https://github.com/redis/redis/blob/unstable/tests/unit/cluster/cli.tcl)（测试选读）检查集群管理命令与槽位。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

### 634　PostgreSQL 常见索引各适合什么数据？

**中等 · AI 参考回答**　B-tree 适合等值与范围，GIN 适合多值包含，GiST 支持空间等扩展类型，BRIN 适合物理有序的大表。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL 索引](https://www.postgresql.org/docs/current/indexes-types.html)
- 开源实现　[PostgreSQL B 树](https://github.com/postgres/postgres/blob/master/src/backend/access/nbtree/nbtsearch.c)
- 论文与评测　[PostgreSQL 索引回归](https://github.com/postgres/postgres/blob/master/src/test/regress/sql/create_index.sql)（测试选读）比较不同索引与查询场景。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 645　MVCC 和乐观锁分别解决什么并发问题？

**中等 · AI 参考回答**　MVCC 让读操作看到符合快照的版本，乐观锁检测提交时的写冲突，不能靠快照自动保护业务更新。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[InnoDB 读视图](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/read/read0read.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[JavaGuide MVCC](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/innodb-implementation-of-mvcc.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 646　RocketMQ 和 Kafka 选型时看什么？

**中等 · AI 参考回答**　按有序范围、延迟投递、流式消费、回放、事务语义和团队运维经验对照目标版本，使用真实流量压测。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kafka 设计](https://kafka.apache.org/41/design/design/)
- 开源实现　[KafkaProducer](https://github.com/apache/kafka/blob/trunk/clients/src/main/java/org/apache/kafka/clients/producer/KafkaProducer.java)
- 论文与评测　[KafkaProducer 测试](https://github.com/apache/kafka/blob/trunk/clients/src/test/java/org/apache/kafka/clients/producer/KafkaProducerTest.java)（测试选读）检查批量投递与发送异常。
- 国内开发实践　[JavaGuide 消息队列](https://github.com/Snailclimb/JavaGuide/blob/main/docs/high-performance/message-queue/message-queue.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 668　Outbox 的消息能保证只发送一次吗？

**中等 · AI 参考回答**　数据库提交和消息确认之间仍有崩溃窗口。用稳定事件 ID、幂等消费与失败补偿实现业务去重。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 事务发件箱和重复投递](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- 开源实现　[RocketMQ · 事务消息生产者](https://github.com/apache/rocketmq/blob/develop/client/src/main/java/org/apache/rocketmq/client/producer/TransactionMQProducer.java)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[Apache RocketMQ · 事务消息与回查](https://rocketmq.apache.org/zh/docs/featureBehavior/04transactionmessage/)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 762　低基数字段在什么条件下值得建索引？

**中等 · AI 参考回答**　少数值只匹配极小比例记录，或可和其他列形成覆盖索引时可能有效，用实际执行计划验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html)
- 开源实现　[MySQL 范围优化](https://github.com/mysql/mysql-server/blob/8.4/sql/range_optimizer/range_analysis.cc)
- 论文与评测　[MySQL 范围优化器测试](https://github.com/mysql/mysql-server/blob/8.4/unittest/gunit/opt_range-t.cc)（测试选读）检查条件的范围构建及组合行为。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-pe-ai-fullstack-first-round-2936121/)

### 816　B+ 树叶子页双向连接对范围查询有什么好处？

**中等 · AI 参考回答**　首次定位后能沿相邻页正向或反向扫描，避免每取下一页都从根节点重新查找。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 索引页](https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html)
- 开源实现　[InnoDB B 树游标](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/btr/btr0cur.cc)
- 论文与评测　[InnoDB 索引测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-index.test)（测试选读）对照索引增删和数据访问。
- 国内开发实践　[JavaGuide MySQL 索引](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/mysql-index.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

### 817　AOF 开启后哪些情况下仍可能丢数据？

**中等 · AI 参考回答**　写入操作系统缓存后尚未刷盘就断电，最近写入可能丢失。风险窗口受刷盘策略和磁盘状态影响。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 持久化](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
- 开源实现　[Redis AOF](https://github.com/redis/redis/blob/unstable/src/aof.c)
- 论文与评测　[Redis AOF 测试](https://github.com/redis/redis/blob/unstable/tests/integration/aof.tcl)（测试选读）覆盖追加文件加载、损坏及恢复。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

<a name="hard"></a>

## 困难 · 25 题

### 374　Redis 和 MySQL 怎样维持一致性？

**困难 · AI 参考回答**　事务提交后失效缓存，失败重试并用变更日志补偿。要求强一致的读路径直接读权威存储。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 事务发件箱和重复投递](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- 开源实现　[MySQL binlog](https://github.com/mysql/mysql-server/blob/8.0/sql/binlog.cc)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[阿里 Canal](https://github.com/alibaba/canal/blob/master/README.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 375　支付超时自动取消如何防止误关已付订单？

**困难 · AI 参考回答**　超时先查支付渠道，未支付时尝试关闭渠道订单，确认关单成功再按待支付状态更新本地。渠道结果未知就继续查询，遇到迟到的支付成功回调按交易号对账。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[InnoDB 锁实现](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/lock/lock0lock.cc)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 384　怎样保证秒杀用户一人一单？

**困难 · AI 参考回答**　原子检查资格与库存，数据库对活动和用户组合加唯一约束，重复请求返回已有订单。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[InnoDB 锁实现](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/lock/lock0lock.cc)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 385　Redis 预扣成功但消息发送失败怎么办？

**困难 · AI 参考回答**　先持久化可重放的预留记录，按业务键重投；过期时确认未成单，再幂等释放库存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 事务发件箱和重复投递](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- 开源实现　[RocketMQ · 事务消息生产者](https://github.com/apache/rocketmq/blob/develop/client/src/main/java/org/apache/rocketmq/client/producer/TransactionMQProducer.java)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[Apache RocketMQ · 事务消息与回查](https://rocketmq.apache.org/zh/docs/featureBehavior/04transactionmessage/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 386　异步落库发现库存不足，用户却看到成功怎么办？

**困难 · AI 参考回答**　先核对是否已扣款、是否确实无库存，停止重复扣减。若已向用户承诺成功，按业务政策补货履约或退款补偿并通知用户。后续把预扣展示为处理中，确认落库后才显示成功。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PostgreSQL · 并发事务与隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 390　怎样通过 binlog 保持缓存更新？

**困难 · AI 参考回答**　订阅已提交变更，按主键删除或更新缓存，维护消费位点，处理重复和乱序，监控延迟。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MySQL 复制](https://dev.mysql.com/doc/refman/8.4/en/replication-implementation.html)
- 开源实现　[MySQL binlog](https://github.com/mysql/mysql-server/blob/8.0/sql/binlog.cc)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[阿里 Canal](https://github.com/alibaba/canal/blob/master/README.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 449　分布式唯一 ID 如果还要求递增，如何实现？

**困难 · AI 参考回答**　趋势递增可用时间戳、节点号与序列号组合。严格全局递增要经过统一排序点，需权衡可用性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[etcd · 租约与原子比较事务](https://etcd.io/docs/v3.6/learning/api/)
- 开源实现　[etcd · Mutex.IsOwner 比较创建修订号](https://github.com/etcd-io/etcd/blob/main/client/v3/concurrency/mutex.go)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[TiDB · 乐观事务冲突与重试](https://docs.pingcap.com/zh/tidb/stable/optimistic-transaction/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 450　Agent 跨多个业务服务时怎样在 Saga 和 TCC 间选？

**困难 · AI 参考回答**　有自然补偿动作可用 Saga。资源支持预留、确认与取消时可用 TCC，二者都要处理重复回调。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS Saga 编排](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html)
- 开源实现　[AWS Powertools · 幂等记录和已保存的响应](https://github.com/aws-powertools/powertools-lambda-python/blob/develop/aws_lambda_powertools/utilities/idempotency/base.py)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[Apache Seata · Saga 状态机、异常与补偿](https://seata.apache.org/zh-cn/docs/user/mode/saga/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 477　MQ 如何实现端到端业务效果只发生一次？

**困难 · AI 参考回答**　生产侧用事务发件箱防丢，消费侧把去重和业务写入放在同一事务。外部操作还需要幂等接口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 事务发件箱和重复投递](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- 开源实现　[RocketMQ · 事务消息生产者](https://github.com/apache/rocketmq/blob/develop/client/src/main/java/org/apache/rocketmq/client/producer/TransactionMQProducer.java)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[Apache RocketMQ · 事务消息与回查](https://rocketmq.apache.org/zh/docs/featureBehavior/04transactionmessage/)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

### 545　分库分表后如何避免读扩散？

**困难 · AI 参考回答**　选择贴近主查询的分片键。非分片键查询可用映射表定位，避免每次广播到全部分片。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[ShardingSphere 分片](https://shardingsphere.apache.org/document/current/en/features/sharding/concept/)
- 开源实现　[ShardingSphere 路由](https://github.com/apache/shardingsphere/blob/master/features/sharding/core/src/main/java/org/apache/shardingsphere/sharding/route/engine/type/standard/ShardingStandardRouteEngine.java)
- 论文与评测　[PostgreSQL 索引测试](https://github.com/postgres/postgres/blob/master/src/test/regress/sql/btree_index.sql)（测试选读）对照范围检索与有序扫描，具体优化器选择依数据库而异。
- 国内开发实践　[ShardingSphere](https://github.com/Apache/Shardingsphere/blob/master/README_ZH.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

### 546　短链访问集中导致分片倾斜怎么办？

**困难 · AI 参考回答**　区分存储倾斜和访问热点。散列分布短码，热点读由多级缓存承担，持续监控各分片负载。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Cluster](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
- 开源实现　[Redis Cluster 故障恢复](https://github.com/redis/redis/blob/unstable/src/cluster_legacy.c)
- 论文与评测　[Redis 集群测试](https://github.com/redis/redis/blob/unstable/tests/unit/cluster/cli.tcl)（测试选读）检查集群管理命令与槽位。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-qt-team-ai-app-rd-2950090/)

### 563　Redis 主节点故障时两种模式怎样恢复？

**困难 · AI 参考回答**　Sentinel 协调选举并提升副本，客户端重查地址。Cluster 中相应分片副本争取投票后接管槽位。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Sentinel](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/)
- 开源实现　[Redis Sentinel](https://github.com/redis/redis/blob/unstable/src/sentinel.c)
- 论文与评测　[Sentinel 故障测试](https://github.com/redis/redis/blob/unstable/tests/sentinel/tests/01-conf-update.tcl)（测试选读）观察主从切换后的地址变化。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

### 577　Redisson Watchdog 如何防止锁提前失效？

**困难 · AI 参考回答**　Redisson 未显式指定租期时，持锁客户端可通过看门狗续期。显式指定正租期时按该时长过期。长时间暂停会错过续租，重要写入还要校验持有者代次。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redisson 锁](https://redisson.pro/docs/data-and-services/locks-and-synchronizers/)
- 开源实现　[RedissonLock](https://github.com/redisson/redisson/blob/master/redisson/src/main/java/org/redisson/RedissonLock.java)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

### 588　Flink 算子出现瓶颈怎么优化？

**困难 · AI 参考回答**　沿反压方向找最慢节点，检查数据倾斜、状态大小和外部 I/O，再调整并行度、分区与批处理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Flink 状态](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/)
- 开源实现　[Flink Checkpoint](https://github.com/apache/flink/blob/master/flink-runtime/src/main/java/org/apache/flink/runtime/checkpoint/CheckpointCoordinator.java)
- 论文与评测　[Flink 检查点测试](https://github.com/apache/flink/blob/master/flink-runtime/src/test/java/org/apache/flink/runtime/checkpoint/CheckpointCoordinatorTest.java)（测试选读）检查快照确认与中断。
- 国内开发实践　[Flink 中文实践](https://github.com/apache/flink/blob/master/docs/content.zh/docs/ops/state/checkpoints.md)

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

### 589　Flink 故障恢复怎样避免重复写入？

**困难 · AI 参考回答**　从一致检查点恢复状态和源位点，接收端使用事务提交或业务键去重，单靠检查点无法约束外部系统。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Flink 状态](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/)
- 开源实现　[Flink Checkpoint](https://github.com/apache/flink/blob/master/flink-runtime/src/main/java/org/apache/flink/runtime/checkpoint/CheckpointCoordinator.java)
- 论文与评测　[Flink 检查点测试](https://github.com/apache/flink/blob/master/flink-runtime/src/test/java/org/apache/flink/runtime/checkpoint/CheckpointCoordinatorTest.java)（测试选读）检查快照确认与中断。
- 国内开发实践　[Flink 中文实践](https://github.com/apache/flink/blob/master/docs/content.zh/docs/ops/state/checkpoints.md)

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

### 612　RabbitMQ 从生产到消费如何降低丢消息风险？

**困难 · AI 参考回答**　发布者启用 confirm 并处理无法路由的退回消息。使用可持久的队列和持久消息，按故障要求选择复制。消费者提交业务后再手动确认，用消息 ID 防止重投产生重复效果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RabbitMQ 发布确认](https://www.rabbitmq.com/tutorials/tutorial-seven-java)
- 开源实现　[RabbitMQ channel](https://github.com/rabbitmq/rabbitmq-server/blob/main/deps/rabbit/src/rabbit_channel.erl)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[JavaGuide 消息队列](https://github.com/Snailclimb/JavaGuide/blob/main/docs/high-performance/message-queue/message-queue.md)

[阿里国际 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-international-ai-app-947565026150211584/)

### 644　怎样实现可重入分布式锁？

**困难 · AI 参考回答**　保存所有者和重入计数，同一所有者加锁递增，解锁递减至零才释放。操作原子化并处理租约失效。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redisson 锁](https://redisson.pro/docs/data-and-services/locks-and-synchronizers/)
- 开源实现　[RedissonLock](https://github.com/redisson/redisson/blob/master/redisson/src/main/java/org/redisson/RedissonLock.java)
- 论文与评测　[Chubby · 粗粒度锁与协调](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/)（摘要）论文介绍分布式协调服务的设计，业务写入端仍需规定过期持有者如何失效。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-fullstack-956307223804682240/)

### 710　ES 写入后，为什么可搜索和持久化是两件事？

**困难 · AI 参考回答**　refresh 打开新段供搜索，translog 帮助崩溃恢复，flush 提交 Lucene 数据并切换日志代。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic translog](https://www.elastic.co/docs/reference/elasticsearch/index-settings/translog)
- 开源实现　[Elastic Translog](https://github.com/elastic/elasticsearch/blob/main/server/src/main/java/org/elasticsearch/index/translog/Translog.java)
- 论文与评测　[MillWheel · 持久状态与容错数据流](https://research.google/pubs/millwheel-fault-tolerant-stream-processing-at-internet-scale/)（摘要）研究把计算图、持久状态和记录流结合，具体恢复粒度要看当前运行时。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 713　Redis Lua 用于抢红包有什么局限？

**困难 · AI 参考回答**　检查与扣减可原子执行，但长脚本阻塞其他命令，跨槽键受限，脚本报错也不会自动回滚已执行的写入。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/)
- 开源实现　[Redis Lua](https://github.com/redis/redis/blob/7.2/src/eval.c)
- 论文与评测　[Redis 脚本测试](https://github.com/redis/redis/blob/unstable/tests/unit/scripting.tcl)（测试选读）覆盖脚本调用、报错和键访问。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[记忆张量 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/memtensor-llm-fullstack-intern-first-round-2940323/)

### 718　百万用户的记忆表如何设计，什么时候分片？

**困难 · AI 参考回答**　用租户、用户、时间建组合索引，向量关联记忆 ID。依据容量增长和单节点压测决定分片时机。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · SQLite 消息及修改历史](https://github.com/mem0ai/mem0/blob/main/mem0/memory/storage.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/moubandaoti-ai-agent-first-952128712667901952/)

### 768　数据库更新成功但缓存删除失败如何补救？

**困难 · AI 参考回答**　把失效事件和业务更新写入同一事务，异步重试删除，监控积压并设置过期时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS · 事务发件箱和重复投递](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- 开源实现　[MySQL binlog](https://github.com/mysql/mysql-server/blob/8.0/sql/binlog.cc)
- 论文与评测　[RIFL · 线性一致的远程操作](https://www.sigops.org/s/conferences/sosp/2015/current/2015-Monterey/126-lee-online.pdf)（正文选读）论文讨论请求标识、结果记录与业务变更的原子性。独立外部服务未必具备相同保证。
- 国内开发实践　[阿里 Canal](https://github.com/alibaba/canal/blob/master/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

### 769　删缓存重试成功后，旧查询又把过期值写回怎么办？

**困难 · AI 参考回答**　保留独立版本水位，回填时原子检查版本，拒绝旧值。严格一致的读直接查主库。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/)
- 开源实现　[Redis Lua](https://github.com/redis/redis/blob/7.2/src/eval.c)
- 论文与评测　[Redis 脚本测试](https://github.com/redis/redis/blob/unstable/tests/unit/scripting.tcl)（测试选读）覆盖脚本调用、报错和键访问。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

### 815　InnoDB 的 UPDATE 命中不同索引时如何加锁？

**困难 · AI 参考回答**　可重复读下唯一键等值命中常用记录锁，非唯一范围扫描可能加临键锁。缺少合适索引会扩大锁定范围。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 各 SQL 加锁](https://dev.mysql.com/doc/refman/8.4/en/innodb-locks-set.html)
- 开源实现　[InnoDB 锁实现](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/lock/lock0lock.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[JavaGuide MVCC](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/innodb-implementation-of-mvcc.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

### 842　MVCC 如何把同一行的多个历史版本连起来？

**困难 · AI 参考回答**　InnoDB 记录带事务 ID 和回滚指针，通过 undo 日志重建旧版本，按 Read View 判断可见性。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[InnoDB 版本](https://dev.mysql.com/doc/refman/8.4/en/innodb-multi-versioning.html)
- 开源实现　[InnoDB 读视图](https://github.com/mysql/mysql-server/blob/8.4/storage/innobase/read/read0read.cc)
- 论文与评测　[InnoDB 锁测试](https://github.com/mysql/mysql-server/blob/8.4/mysql-test/suite/innodb/t/innodb-lock.test)（测试选读）用并发会话区分锁等待和成功写入。
- 国内开发实践　[JavaGuide MVCC](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/mysql/innodb-implementation-of-mvcc.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-second-round-944286343738257408/)

### 930　百亿级商品的增删改查如何设计表与索引？

**困难 · AI 参考回答**　按商品 ID 分片，主表存通用字段，扩展属性分离。搜索用异步索引，删除通过版本标记同步。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[ShardingSphere 分片](https://shardingsphere.apache.org/document/current/en/features/sharding/concept/)
- 开源实现　[ShardingSphere 路由](https://github.com/apache/shardingsphere/blob/master/features/sharding/core/src/main/java/org/apache/shardingsphere/sharding/route/engine/type/standard/ShardingStandardRouteEngine.java)
- 论文与评测　[PostgreSQL 索引测试](https://github.com/postgres/postgres/blob/master/src/test/regress/sql/btree_index.sql)（测试选读）对照范围检索与有序扫描，具体优化器选择依数据库而异。
- 国内开发实践　[ShardingSphere](https://github.com/Apache/Shardingsphere/blob/master/README_ZH.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-cloud-ai-application-first-round-2913841/)
