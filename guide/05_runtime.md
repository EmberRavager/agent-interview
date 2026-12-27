# 运行时与故障恢复 · 26 题

[专题目录](README.md) · [面经来源](sources.md)

## 041　工单创建超时，但外部系统可能已写入，如何恢复？

**AI 参考回答**　先标记结果待确认，按调用前保存的业务键查工单。已创建就补记回执。查不到可能是同步延迟，只有下游保证幂等且仍在有效期内，才用原键重试。否则先对账。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 042　Reconcile 怎么把异常任务恢复到正确状态？

**AI 参考回答**　比较持久化的目标状态、已完成步骤和外部实际结果。只补做缺失动作，重复执行协调过程也应得到一致结果。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 043　Worker 进程崩溃后，Lease 怎么处理？

**AI 参考回答**　正常退出时主动释放租约。进程崩溃后等待租约失效，再由其他节点原子接管并更新代次，旧进程恢复后不得继续写入。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 044　Fencing Token 怎么避免新旧 Worker 相互覆盖？

**AI 参考回答**　每次接管都分配更大的代次。提交时由存储端在同一事务内核对当前代次并写入，旧代次被拒绝。外部工具若不检查代次，仍要单独做幂等。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 045　为什么已有租约，还需要在写入端校验令牌？

**AI 参考回答**　租约只能约定持有期限，暂停的进程恢复后仍可能提交。把递增标识随写请求传给资源端，拒绝旧代次操作。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 046　能保证同一时刻只有一个 Worker 在构建吗？

**AI 参考回答**　租约失效时新旧进程可能短暂重叠。可隔离构建目录并限制只有当前持有者能发布结果，避免把独占提交误当独占计算。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 047　怎么设计进程崩溃后仍可恢复的状态机？

**AI 参考回答**　持久化当前步骤、输入、执行意图和结果。按条件推进状态，重启后跳过完成项，对执行结果未明的步骤先查证。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 048　根因分析错了，LangGraph 怎么重新触发诊断？

**AI 参考回答**　校验节点把失败证据写回状态，条件边回到补充证据或重新分析节点。限制回跳次数，持续失败就转人工。

[京东 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939625784929538048?sourceSSR=post)

## 049　长周期运行怎样避免 Agent 偏离原目标？

**AI 参考回答**　保存原始目标、验收条件和用户批准的变更。每个阶段对照产物检查剩余差距，超出原范围的动作先暂停确认。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541088820695040?sourceSSR=post)

## 050　多个 Agent 有分布式锁，为什么还能写错任务状态？

**AI 参考回答**　锁只约束临界区，读取后再加锁可能仍拿着旧值。写入时同时检查状态版本和所有权，冲突则重读后重新计算。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 171　用户中途打断工具调用怎么办？

**AI 参考回答**　持久化取消标记，停止后续调度并尝试取消下游。对已发出的写操作查询最终结果。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

## 172　Agent 运行时用户补充指令，如何让新要求生效？

**AI 参考回答**　将新消息放入任务事件队列，在安全边界合并，重新检查计划及原有授权。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

## 173　如何校准历史消息和工具调用 ID 的关系？

**AI 参考回答**　按 ID 配对调用与响应，检查丢失、重复和乱序。压缩历史时成对保留或删除。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

## 174　Agent 声称执行成功却没真正执行，怎样预防？

**AI 参考回答**　把成功状态绑定到可信回执或业务回查，模型输出不能直接修改完成标记。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-agent-dev-first-round-2916408/)

## 191　前端断线重连后如何接收遗漏消息？

**AI 参考回答**　按任务持久化带序号的事件，凭最后已读位置补发并去重。超出保留期先取快照。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 192　审计信息能帮助发现哪些 Agent 问题？

**AI 参考回答**　串联身份、授权、工具参数摘要和回执，可定位越权、重复执行及审批后参数变化。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 245　A 后并行执行 B、C、D，D 崩溃后 E 怎么继续？

**AI 参考回答**　持久化 B、C 的完成标记，只恢复 D。三个前置结果都有效时原子放行 E。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 246　怎样让任务自动恢复而不把每次异常都推给用户？

**AI 参考回答**　区分安全重试、自动修复和必须人工判断的失败。限定恢复次数，授权变化和不可逆动作单独处理。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 282　循环中断一定代表执行失败吗？

**AI 参考回答**　等待审批、主动暂停、取消和异常失败语义不同。记录中断原因及可恢复点，再决定下一步。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 284　Checkpointer 的持久化存储如何设计？

**AI 参考回答**　按租户、线程、命名空间和快照版本索引。原子写入状态、下一步与元数据，控制保留期限。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 285　恢复任务时用户权限或模型版本变化怎么办？

**AI 参考回答**　重新鉴权。配置优先使用可用的原版本，不兼容时显式迁移并验证，必要时从安全节点重跑。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 332　Planner 与 Executor 为什么用异步调度？

**AI 参考回答**　长工具调用会占住同步请求。把计划和步骤状态持久化，由执行器异步领取并回传结果。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 333　恢复任务时发现快照不一致怎么办？

**AI 参考回答**　核对版本、事件序号和外部回执，退回最近一致快照重放。副作用不明时隔离任务等待核对。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 436　存在依赖且用户会中途改主意，DAG 和状态机各管什么？

**AI 参考回答**　DAG 描述依赖和可并行节点，状态机控制暂停、更正、作废与恢复。更正后重算受影响子图。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 437　两个执行者都读到版本 7，CAS 能保证什么？

**AI 参考回答**　在同一存储中只有一个基于版本 7 的条件更新能成功，无法撤回失败方已发出的外部动作。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 473　人工审批被驳回或超时，任务怎样继续？

**AI 参考回答**　将拒绝与超时分别持久化，禁止原动作执行。可以修改方案后重新申请，或结束并保留未完成原因。

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)
