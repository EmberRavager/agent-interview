# Java 与并发 · 19 题

[专题目录](README.md) · [面经来源](sources.md)

## 397　Java 的 sleep 和 wait 有什么区别？

**AI 参考回答**　sleep 暂停线程但不释放持有的监视器，wait 要求持有对应监视器并在等待时释放它。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 398　什么情况会导致 Java 内存泄漏？

**AI 参考回答**　已无业务用途的对象仍被长生命周期引用持有，因而不能回收，常见于无界缓存和监听器。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufangzhitou-agent-dev-first-round-2916834/)

## 399　工作流引擎为什么引入读写锁？

**AI 参考回答**　允许多个读取共享稳定配置，更新时独占以保护跨字段不变量。只在同一进程内有效。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 400　编排节点与底层接口，锁应该放在哪一层？

**AI 参考回答**　保护共享状态的实际所有者，让所有访问路径遵循同一规则。外部慢调用尽量移出临界区。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 401　读接口能否一律不加锁？

**AI 参考回答**　不可变快照可无锁读取。共享可变状态涉及多字段一致性时，需要读锁或等价的发布机制。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 402　ConcurrentHashMap 如何支持并发更新？

**AI 参考回答**　以常见 JDK 8 实现为例，空桶用 CAS，冲突时在桶级同步，读操作通常不锁整张表。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 403　HashMap 链表转红黑树的条件是什么？

**AI 参考回答**　JDK 8 树化阈值常量是 8，向已有 8 个节点的桶再插入时触发检查，容量不足 64 时优先扩容。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 404　HashMap 的底层结构与线程安全性如何？

**AI 参考回答**　数组按散列定位桶，冲突以链表或树处理。并发读写需同步或使用 ConcurrentHashMap。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 405　volatile 能保证复合操作原子性吗？

**AI 参考回答**　它提供可见性和一定的有序性，不能让自增等读改写整体原子化。可选原子类或锁。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 406　AQS 如何支撑同步器？

**AI 参考回答**　维护同步状态和等待队列，子类定义获取与释放规则，框架处理排队、阻塞与唤醒。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 407　ThreadPoolExecutor 的七个构造参数是什么？

**AI 参考回答**　核心线程数、最大线程数、空闲存活时间、时间单位、工作队列、线程工厂和拒绝策略。

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

## 408　DiscardOldestPolicy 和 DiscardPolicy 各丢弃什么？

**AI 参考回答**　前者在运行中移除队首后重试提交，后者丢弃新任务。关键任务应避免静默丢弃。

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

## 409　悲观锁和乐观锁怎样取舍？

**AI 参考回答**　悲观锁先取得互斥权，乐观锁在提交时检测冲突。冲突少且重试便宜时适合后者。

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

## 410　为什么 CAS 有时快、有时会让线程空转？

**AI 参考回答**　低冲突时无需阻塞；高冲突下反复失败会消耗 CPU，应限制自旋或转入阻塞。

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

## 411　父任务向同一线程池提交子任务并等待，有什么风险？

**AI 参考回答**　父任务占满工作线程后，子任务无法启动，形成饥饿死锁。可用异步组合或独立线程池。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 412　ThreadLocal 如何隔离数据，线程复用要注意什么？

**AI 参考回答**　数据关联当前线程。线程池复用时应在 finally 中 remove，避免跨请求残留。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 413　Spring 声明式事务怎样开启，何时可能失效？

**AI 参考回答**　配置事务管理并通过代理调用带事务注解的方法。常见代理模式下自调用会绕过拦截。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 414　Spring AOP 如何把通用逻辑插入业务调用？

**AI 参考回答**　用切点选择方法，代理在调用前后执行通知。常用于日志、权限检查和事务。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 415　Spring Bean 从创建到销毁经历哪些阶段？

**AI 参考回答**　实例化、填充属性、感知回调、初始化前后处理，再投入使用。容器关闭时对受管对象执行销毁回调。

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)
