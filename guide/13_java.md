# Java 与并发 · 31 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 11 题](#easy) → [中等 · 11 题](#medium) → [困难 · 9 题](#hard)

<a name="easy"></a>

## 简单 · 11 题

### 397　Java 的 sleep 和 wait 有什么区别？

**简单 · AI 参考回答**　**sleep 暂停线程但不释放持有的监视器，wait 要求持有对应监视器并在等待时释放它。**

所以持锁时 sleep，其他线程仍进不了同一临界区。调用 wait 的线程被唤醒后，还得重新获得那把锁才能返回。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
- 开源实现　[OpenJDK Thread](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/lang/Thread.java)
- 论文与评测　[JDK 休眠测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/lang/Thread/SleepSanity.java)（测试选读）检查暂停时长及线程中断。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

### 398　什么情况会导致 Java 内存泄漏？

**简单 · AI 参考回答**　**Java 内存泄漏最典型的情形是对象已经没用了，垃圾回收器却仍能从存活的引用链找到它。**

已无业务用途的对象仍被长生命周期引用持有，因而不能回收，常见于无界缓存和监听器。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JVM 内存](https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html)
- 开源实现　[OpenJDK ThreadLocal](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/lang/ThreadLocal.java)
- 论文与评测　[JDK ThreadLocal](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadLocalTest.java)（测试选读）检查线程隔离与清除。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

### 401　读接口能否一律不加锁？

**简单 · AI 参考回答**　**读操作能否不加锁，取决于并发写入时能否读到满足一致性要求的状态。**

不可变快照可无锁读取。共享可变状态涉及多字段一致性时，需要读锁或等价的发布机制。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 读写锁](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantReadWriteLock.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 404　HashMap 的底层结构与线程安全性如何？

**简单 · AI 参考回答**　**常见 OpenJDK 实现用数组加链表或红黑树存储，HashMap 本身不保证线程安全。**

数组按散列定位桶，冲突以链表或树处理。并发读写需同步或使用 ConcurrentHashMap。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html)
- 开源实现　[OpenJDK HashMap](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/HashMap.java)
- 论文与评测　[OpenJDK 哈希冲突](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/Map/Collisions.java)（测试选读）覆盖冲突键的插入和删除。
- 国内开发实践　[JavaGuide 集合](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/collection/java-collection-questions-01.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 405　volatile 能保证复合操作原子性吗？

**简单 · AI 参考回答**　**不能，volatile 能让线程看到更新，却不能把读取、计算、写回合成一次原子操作。**

它提供可见性和一定的有序性，不能让自增等读改写整体原子化。可选原子类或锁。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JLS 17 线程与锁](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 407　ThreadPoolExecutor 的七个构造参数是什么？

**简单 · AI 参考回答**　**核心线程数、最大线程数、空闲存活时间、时间单位、工作队列、线程工厂和拒绝策略。**

理解这七项可以沿提交路径看。核心线程满后先尝试排队，队列满了再尝试扩到最大线程数，仍然接不下才触发拒绝策略。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程池参数与拒绝策略](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- 开源实现　[JDK21 ThreadPoolExecutor](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/concurrent/ThreadPoolExecutor.java)
- 论文与评测　[OpenJDK 线程池测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadPoolExecutorTest.java)（测试选读）覆盖拒绝策略、提交与关闭语义，容量需另做压测。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

### 408　DiscardOldestPolicy 和 DiscardPolicy 各丢弃什么？

**简单 · AI 参考回答**　**DiscardPolicy 丢掉新提交的任务，DiscardOldestPolicy 在线程池运行时移除队头再重试提交。**

线程池仍运行时，DiscardOldestPolicy 从工作队列取走队首，再尝试提交新任务。优先队列的队首未必最老。DiscardPolicy 静默丢弃新任务，两者都可能让等待结果的调用方一直等下去。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程池参数与拒绝策略](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- 开源实现　[JDK21 ThreadPoolExecutor](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/concurrent/ThreadPoolExecutor.java)
- 论文与评测　[OpenJDK 线程池测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadPoolExecutorTest.java)（测试选读）覆盖拒绝策略、提交与关闭语义，容量需另做压测。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

### 409　悲观锁和乐观锁怎样取舍？

**简单 · AI 参考回答**　**冲突频繁且重做昂贵时偏向悲观锁，冲突少且能安全重试时偏向乐观锁。**

悲观锁先取得互斥权，乐观锁在提交时检测冲突。冲突少且重试便宜时适合后者。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK21 并发包](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

### 412　ThreadLocal 如何隔离数据，线程复用要注意什么？

**简单 · AI 参考回答**　**ThreadLocal 按线程隔离数据，线程池复用线程时，上一个请求留下的值可能被下一个请求读到。**

数据关联当前线程。线程池复用时应在 finally 中 remove，避免跨请求残留。异步任务切换线程后需要显式传递请求上下文。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK ThreadLocal](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/ThreadLocal.html)
- 开源实现　[OpenJDK ThreadLocal](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/lang/ThreadLocal.java)
- 论文与评测　[JDK ThreadLocal](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadLocalTest.java)（测试选读）检查线程隔离与清除。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 414　Spring AOP 如何把通用逻辑插入业务调用？

**简单 · AI 参考回答**　**Spring AOP 通过代理拦截匹配切点的方法调用，在调用前后或异常路径上执行通知。**

Spring AOP 用切点选中方法，外部调用经过代理时进入拦截器链，通知可在调用前、返回后或异常时执行。例如事务拦截器按结果决定提交或回滚。对象内部自调用可能绕开代理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Spring 代理](https://docs.spring.io/spring-framework/reference/core/aop/proxying.html)
- 开源实现　[Spring 事务拦截](https://github.com/spring-projects/spring-framework/blob/main/spring-tx/src/main/java/org/springframework/transaction/interceptor/TransactionInterceptor.java)
- 论文与评测　[Spring 事务测试](https://github.com/spring-projects/spring-framework/blob/main/spring-tx/src/test/java/org/springframework/transaction/annotation/AnnotationTransactionInterceptorTests.java)（测试选读）可核对异常路径的回滚行为。
- 国内开发实践　[JavaGuide Spring](https://github.com/Snailclimb/JavaGuide/blob/main/docs/system-design/framework/spring/spring-knowledge-and-questions-summary.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 938　BeanFactory 和 ApplicationContext 的职责有何区别？

**简单 · AI 参考回答**　前者提供 Bean 获取和管理，后者在此基础上集成事件、国际化、资源加载与后处理器自动注册。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Spring BeanFactory](https://docs.spring.io/spring-framework/reference/core/beans/beanfactory.html)
- 开源实现　[Spring BeanFactory](https://github.com/spring-projects/spring-framework/blob/main/spring-beans/src/main/java/org/springframework/beans/factory/support/AbstractAutowireCapableBeanFactory.java)
- 论文与评测　[Spring 上下文测试](https://github.com/spring-projects/spring-framework/blob/main/spring-context/src/test/java/org/springframework/context/support/GenericApplicationContextTests.java)（测试选读）检查组件注册和容器生命周期。
- 国内开发实践　[JavaGuide Spring](https://github.com/Snailclimb/JavaGuide/blob/main/docs/system-design/framework/spring/spring-knowledge-and-questions-summary.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

<a name="medium"></a>

## 中等 · 11 题

### 399　工作流引擎为什么引入读写锁？

**中等 · AI 参考回答**　允许多个读取共享稳定配置，更新时独占以保护跨字段不变量。只在同一进程内有效。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 读写锁](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantReadWriteLock.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 400　编排节点与底层接口，锁应该放在哪一层？

**中等 · AI 参考回答**　保护共享状态的实际所有者，让所有访问路径遵循同一规则。外部慢调用尽量移出临界区。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 读写锁](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantReadWriteLock.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 403　HashMap 链表转红黑树的条件是什么？

**中等 · AI 参考回答**　以 OpenJDK 的 putVal 路径为例，向已有 8 个节点的链表桶插入新键会检查树化。表容量小于 64 时优先扩容。覆盖旧值不会新增节点，其他写入路径需单看实现。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html)
- 开源实现　[OpenJDK HashMap](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/HashMap.java)
- 论文与评测　[OpenJDK 哈希冲突](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/Map/Collisions.java)（测试选读）覆盖冲突键的插入和删除。
- 国内开发实践　[JavaGuide 集合](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/collection/java-collection-questions-01.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 410　为什么 CAS 有时快、有时会让线程空转？

**中等 · AI 参考回答**　低冲突时无需阻塞；高冲突下反复失败会消耗 CPU，应限制自旋或转入阻塞。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 原子更新](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/package-summary.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

### 413　Spring 声明式事务怎样开启，何时可能失效？

**中等 · AI 参考回答**　配置事务管理并通过代理调用带事务注解的方法。常见代理模式下自调用会绕过拦截。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Spring 事务代理](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html)
- 开源实现　[Spring 事务拦截](https://github.com/spring-projects/spring-framework/blob/main/spring-tx/src/main/java/org/springframework/transaction/interceptor/TransactionInterceptor.java)
- 论文与评测　[Spring 事务测试](https://github.com/spring-projects/spring-framework/blob/main/spring-tx/src/test/java/org/springframework/transaction/annotation/AnnotationTransactionInterceptorTests.java)（测试选读）可核对异常路径的回滚行为。
- 国内开发实践　[JavaGuide Spring](https://github.com/Snailclimb/JavaGuide/blob/main/docs/system-design/framework/spring/spring-knowledge-and-questions-summary.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 415　Spring Bean 从创建到销毁经历哪些阶段？

**中等 · AI 参考回答**　实例化后填充属性，执行感知回调和初始化前处理、初始化方法、初始化后处理。容器关闭时销毁受管单例，原型 Bean 交付后的清理由使用者负责。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Spring 生命周期](https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html)
- 开源实现　[Spring BeanFactory](https://github.com/spring-projects/spring-framework/blob/main/spring-beans/src/main/java/org/springframework/beans/factory/support/AbstractAutowireCapableBeanFactory.java)
- 论文与评测　[Spring 上下文测试](https://github.com/spring-projects/spring-framework/blob/main/spring-context/src/test/java/org/springframework/context/support/GenericApplicationContextTests.java)（测试选读）检查组件注册和容器生命周期。
- 国内开发实践　[JavaGuide Spring](https://github.com/Snailclimb/JavaGuide/blob/main/docs/system-design/framework/spring/spring-knowledge-and-questions-summary.md)

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

### 517　异步转存任务怎样配置线程池？

**中等 · AI 参考回答**　按存储吞吐、单任务耗时和连接数估算并发。限制队列与内存占用，过载时退避或延后调度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程池参数与拒绝策略](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- 开源实现　[JDK21 ThreadPoolExecutor](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/concurrent/ThreadPoolExecutor.java)
- 论文与评测　[OpenJDK 线程池测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadPoolExecutorTest.java)（测试选读）覆盖拒绝策略、提交与关闭语义，容量需另做压测。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-development-first-round-2927213/)

### 664　线程池拒绝策略怎样按业务选？

**中等 · AI 参考回答**　不能丢任务就明确拒绝并持久化重试，允许调用方背压时考虑调用者执行。事件循环线程不宜承接阻塞工作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程池参数与拒绝策略](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- 开源实现　[JDK21 ThreadPoolExecutor](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/concurrent/ThreadPoolExecutor.java)
- 论文与评测　[OpenJDK 线程池测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadPoolExecutorTest.java)（测试选读）覆盖拒绝策略、提交与关闭语义，容量需另做压测。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 665　线程之间如何传递共享数据才安全？

**中等 · AI 参考回答**　优先传不可变对象或使用线程安全队列。共享可变对象要明确唯一写入者或同步规则。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JLS 17 线程与锁](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 876　ForkJoinPool 适合哪类 Agent 子任务？

**中等 · AI 参考回答**　适合可递归拆分的计算密集任务，通过工作窃取均衡负载。长时间阻塞的模型请求宜使用独立执行器。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK ForkJoinPool](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ForkJoinPool.html)
- 开源实现　[OpenJDK ForkJoinPool](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/ForkJoinPool.java)
- 论文与评测　[JDK ForkJoinPool 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ForkJoinPoolTest.java)（测试选读）检验分叉任务提交与完成。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

### 877　Spring 创建 Bean 时如何完成依赖注入？

**中等 · AI 参考回答**　按定义解析候选 Bean，构造注入在实例化时传参，字段和方法注入在属性填充阶段完成，再进入初始化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Spring 生命周期](https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html)
- 开源实现　[Spring BeanFactory](https://github.com/spring-projects/spring-framework/blob/main/spring-beans/src/main/java/org/springframework/beans/factory/support/AbstractAutowireCapableBeanFactory.java)
- 论文与评测　[Spring 上下文测试](https://github.com/spring-projects/spring-framework/blob/main/spring-context/src/test/java/org/springframework/context/support/GenericApplicationContextTests.java)（测试选读）检查组件注册和容器生命周期。
- 国内开发实践　[JavaGuide Spring](https://github.com/Snailclimb/JavaGuide/blob/main/docs/system-design/framework/spring/spring-knowledge-and-questions-summary.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

<a name="hard"></a>

## 困难 · 9 题

### 402　ConcurrentHashMap 如何支持并发更新？

**困难 · AI 参考回答**　以常见 JDK 8 实现为例，空桶用 CAS，冲突时在桶级同步，读操作通常不锁整张表。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html)
- 开源实现　[OpenJDK ConcurrentHashMap](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/ConcurrentHashMap.java)
- 论文与评测　[OpenJDK 并发映射测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ConcurrentHashMapTest.java)（测试选读）核对插入与覆盖语义，树化条件需结合实现。
- 国内开发实践　[JavaGuide 集合](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/collection/java-collection-questions-01.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

### 406　AQS 如何支撑同步器？

**困难 · AI 参考回答**　维护同步状态和等待队列，子类定义获取与释放规则，框架处理排队、阻塞与唤醒。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK AQS](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/AbstractQueuedSynchronizer.html)
- 开源实现　[OpenJDK AQS](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/concurrent/locks/AbstractQueuedSynchronizer.java)
- 论文与评测　[OpenJDK AQS 测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/AbstractQueuedSynchronizerTest.java)（测试选读）检查互斥、等待及唤醒场景。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 411　父任务向同一线程池提交子任务并等待，有什么风险？

**困难 · AI 参考回答**　父任务占满工作线程后，子任务无法启动，形成饥饿死锁。可用异步组合或独立线程池。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程池参数与拒绝策略](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- 开源实现　[JDK21 ThreadPoolExecutor](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/concurrent/ThreadPoolExecutor.java)
- 论文与评测　[OpenJDK 线程池测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadPoolExecutorTest.java)（测试选读）覆盖拒绝策略、提交与关闭语义，容量需另做压测。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 593　线程池打满且请求超时，怎样迅速判断根因？

**困难 · AI 参考回答**　检查活跃线程、队列增长和拒绝数，再抽取线程栈区分锁等待、远程 I/O 与计算热点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程池参数与拒绝策略](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- 开源实现　[JDK21 ThreadPoolExecutor](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/concurrent/ThreadPoolExecutor.java)
- 论文与评测　[OpenJDK 线程池测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadPoolExecutorTest.java)（测试选读）覆盖拒绝策略、提交与关闭语义，容量需另做压测。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

### 666　JVM 发生 OOM，怎样判断内存耗在哪里？

**困难 · AI 参考回答**　先看错误类型，区分堆、直接内存、元空间和线程创建失败，再检查对应转储与资源上限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JVM 内存](https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html)
- 开源实现　[OpenJDK G1Policy](https://github.com/openjdk/jdk/blob/master/src/hotspot/share/gc/g1/g1Policy.cpp)
- 论文与评测　[G1 大对象分配测试](https://github.com/openjdk/jdk/blob/master/test/hotspot/jtreg/gc/g1/TestHumongousAllocConcurrentStart.java)（测试选读）单独检查大对象分配和并发标记的触发。
- 国内开发实践　[JavaGuide 垃圾回收](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/jvm/jvm-garbage-collection.md)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 897　Spring 应用启动慢，从哪些环节缩短耗时？

**困难 · AI 参考回答**　记录启动阶段，精简组件扫描和自动配置，非必要 Bean 可延迟加载，关键依赖在就绪前预热。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Spring 生命周期](https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html)
- 开源实现　[Spring BeanFactory](https://github.com/spring-projects/spring-framework/blob/main/spring-beans/src/main/java/org/springframework/beans/factory/support/AbstractAutowireCapableBeanFactory.java)
- 论文与评测　[Spring 上下文测试](https://github.com/spring-projects/spring-framework/blob/main/spring-context/src/test/java/org/springframework/context/support/GenericApplicationContextTests.java)（测试选读）检查组件注册和容器生命周期。
- 国内开发实践　[JavaGuide Spring](https://github.com/Snailclimb/JavaGuide/blob/main/docs/system-design/framework/spring/spring-knowledge-and-questions-summary.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-app-first-round-942091198347345920/)

### 898　G1 收集器如何控制停顿？

**困难 · AI 参考回答**　堆划为多个区域，按预测停顿预算选择回收集合，并发标记后逐步混合回收。停顿目标并非硬保证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Oracle G1](https://docs.oracle.com/en/java/javase/21/gctuning/garbage-first-g1-garbage-collector1.html)
- 开源实现　[OpenJDK G1Policy](https://github.com/openjdk/jdk/blob/master/src/hotspot/share/gc/g1/g1Policy.cpp)
- 论文与评测　[G1 大对象分配测试](https://github.com/openjdk/jdk/blob/master/test/hotspot/jtreg/gc/g1/TestHumongousAllocConcurrentStart.java)（测试选读）单独检查大对象分配和并发标记的触发。
- 国内开发实践　[JavaGuide 垃圾回收](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/jvm/jvm-garbage-collection.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-app-first-round-942091198347345920/)

### 926　多条长视频同时处理时，线程池如何防止资源被占满？

**困难 · AI 参考回答**　按解码、模型调用和写入分池，用有界队列和单视频并发上限施加背压，监测内存与显存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 线程池参数与拒绝策略](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- 开源实现　[JDK21 ThreadPoolExecutor](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/concurrent/ThreadPoolExecutor.java)
- 论文与评测　[OpenJDK 线程池测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ThreadPoolExecutorTest.java)（测试选读）覆盖拒绝策略、提交与关闭语义，容量需另做压测。
- 国内开发实践　[JavaGuide 线程池](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-03.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

### 928　用 wait 和 notify 实现生产消费栈时怎样检查并发错误？

**困难 · AI 参考回答**　用同一监视器保护栈，在 while 内检查空满条件，状态改变后唤醒等待者，正确处理中断。多种等待条件共用监视器时优先用 notifyAll，避免只唤醒同类等待者。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
- 开源实现　[OpenJDK Thread](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/lang/Thread.java)
- 论文与评测　[OpenJDK 队列测试](https://github.com/openjdk/jdk/blob/master/test/jdk/java/util/concurrent/tck/ArrayBlockingQueueTest.java)（测试选读）检查生产消费并发及中断行为。
- 国内开发实践　[JavaGuide 并发实践](https://github.com/Snailclimb/JavaGuide/blob/main/docs/java/concurrent/java-concurrent-questions-02.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-cloud-ai-application-first-round-2913841/)
