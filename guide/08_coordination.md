# 多智能体协作 · 32 题

[专题目录](README.md) · [面经来源](sources.md)

## 001　风控归因为什么拆成三级 Agent？单层做不到吗？

**AI 参考回答**　先解释归因要协调哪些独立证据。只有编排、领域分析和复核各有清晰职责，且对照实验显示收益时才保留三级，否则合并。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

## 021　主 Agent 给子 Agent 传上下文，摘要丢字段怎么办？

**AI 参考回答**　把任务 ID、约束和必需参数放在有校验的结构化字段里。摘要只传背景，必填项缺失时回读原记录。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932407145864130560?sourceSSR=post)

## 050　多个 Agent 有分布式锁，为什么还能写错任务状态？

**AI 参考回答**　锁只约束临界区，读取后再加锁可能仍拿着旧值。写入时同时检查状态版本和所有权，冲突则重读后重新计算。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 071　多 Agent 并行时会争哪些资源，如何隔离？

**AI 参考回答**　常见竞争包括模型配额、CPU、数据库连接和文件。按任务分配工作区，用并发限制和配额控制共享资源。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 072　多个 Agent 的上下文和状态该共享还是通过消息传递？

**AI 参考回答**　各自保存私有推理所需的任务状态，跨任务只传必要输入与产物。共享事实统一版本管理，避免复制整段会话。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 073　多个 Agent 同时修改同一文件，如何避免冲突？

**AI 参考回答**　使用独立工作区和同一基线生成变更，再由协调者串行合并。发现版本冲突就重新计算补丁并运行测试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 074　子 Agent 挂掉后，怎么让总任务继续？

**AI 参考回答**　持久化子任务进度并设置超时。独立分支继续执行，失败分支从安全边界重派，缺少必需产物时暂停依赖步骤。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 075　子 Agent 怎样把任务进度和结果交给中心调度器？

**AI 参考回答**　消息携带任务 ID、父任务 ID、状态、产物引用和错误信息。调度器按事件 ID 去重，检查依赖齐备后继续。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 130　中心调度 Agent 怎样界定子任务的职责？

**AI 参考回答**　为子任务声明输入、可用工具、产出契约和失败出口，中心层验证结果、处理冲突并汇总。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 131　多 Agent 常见协作模式有哪些？

**AI 参考回答**　主管分派适合统一把关，角色交接适合连续对话，并行分支适合能独立验收的任务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 222　如何避免多个 Agent 层层放大幻觉？

**AI 参考回答**　交接时附证据和置信度，保留原始出处。关键事实由独立工具核验，投票不能代替证据。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 238　调度模型虚构不存在的能力怎么处理？

**AI 参考回答**　只允许从当前注册且已授权的能力中选择，执行前校验名称和参数，失败时返回可用候选。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-test-development-second-round-2915577/)

## 292　子 Agent 的工具和消息权限如何隔离？

**AI 参考回答**　按子任务签发能力范围，消息只投递给指定接收方。服务端校验工具、资源与会话归属。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 351　Coordinator 与角色分工模式有何区别？

**AI 参考回答**　协调者模式规定任务归属、调度和合并权，角色模式规定专业职责。两种设计可以同时使用。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 352　Coordinator 和自组织 Swarm 如何取舍？

**AI 参考回答**　集中调度便于统一约束与审计，自组织适合局部协作，但更难控制重复执行、预算和全局一致性。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 353　中心协调者的吞吐瓶颈怎么识别？

**AI 参考回答**　观察等待调度时长、消息积压、上下文大小和工作节点空闲率，区分调度拥塞与执行拥塞。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 354　中心 Coordinator 崩溃，如何恢复？

**AI 参考回答**　持久化任务图和分派记录，选出新负责人后先核对已完成产物，再重新派发未完成步骤。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 355　多个 Coordinator 能否直接消除单点？

**AI 参考回答**　可按任务分片并配置主备，但同一任务仍需明确所有者，避免重复分派和冲突提交。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 356　如何评估子任务之间的耦合度？

**AI 参考回答**　观察共享文件、接口依赖、前置产物和合并冲突率。频繁交换中间状态通常表示拆分不合适。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 357　任务拆分无法完全隔离时如何协作？

**AI 参考回答**　先约定共享接口和变更顺序，共享资源由单一负责人合并，其他部分独立执行并联合测试。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[长鑫存储 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changxin-memory-agent-dev-2935188/)

## 363　模型输出不稳定时哪些情况必须转人工？

**AI 参考回答**　高风险操作、证据冲突或反复修复仍无法通过校验时暂停，交付原始请求、已查证据与待定事项。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-agent-second-round-945724923471761408/)

## 474　多个 Agent 产出相互冲突的结论，如何仲裁？

**AI 参考回答**　对齐任务版本和证据来源，先用确定性检查裁决事实。证据仍冲突就保留分歧并升级处理。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

## 505　如何将一台电脑上运行的 Agent 任务交给另一台？

**AI 参考回答**　传递任务快照、产物引用和协议版本。目标端重新鉴权并确认接管，原端停止提交。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-dev-2938917/)

## 601　多个 Agent 不断互相复述、无人收尾怎么办？

**AI 参考回答**　为交接指定负责人、必须新增的信息和终止条件。连续没有进展时由协调者合并已知结论并结束。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E9%80%9A%E7%94%A8-agent-three-rounds-963452523304456192/)

## 725　多个 Agent 对共享任务给出冲突结论时怎么办？

**AI 参考回答**　分别提交证据和候选变更，由协调者按可验证规则裁决，无法判定时保留分歧并转人工。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-947443546225700864/)

## 830　多 Agent 写长文档如何防止各章节互相矛盾？

**AI 参考回答**　共享大纲、术语和事实表，各节提交来源及断言，合并时按实体核对数字、日期与定义。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

## 885　售前、订单和售后 Agent 之间怎么转交客服请求？

**AI 参考回答**　售前查商品，订单模块鉴权查状态，售后执行规则与申诉。转交时携带已核实订单和未解决诉求。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 916　多 Agent 通信如何选择共享内存或消息队列？

**AI 参考回答**　同进程低延迟协作用受控共享状态，跨进程且需缓冲或恢复时用队列，并为重复投递设计幂等。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[月之暗面 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/yuezhianmian-agent-application-development-938540926761172992/)

## 917　并行 Agent 会争抢哪些资源，怎样隔离？

**AI 参考回答**　模型配额、文件、连接池和算力都可能冲突。按任务划工作区和配额，对共享写入做版本检查。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[月之暗面 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/yuezhianmian-agent-application-development-938540926761172992/)

## 927　Critic 判定执行结果不合格，应该怎样反馈？

**AI 参考回答**　返回未通过的验收项、对应证据和最小修正范围。局部缺陷交执行者，计划错误才退回规划者。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

## 978　大模型做规划，小模型做执行，怎样保证执行质量？

**AI 参考回答**　把任务拆成有明确输入和判据的步骤，用工具验证结果，执行失败或超出能力时再升级给大模型。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-developer-first-round-931898194231820288/)

## 999　怎样让子 Agent 在执行中使用主 Agent 的部分上下文？

**AI 参考回答**　启动时传任务快照，运行中通过受控接口读取必要的版本化字段，结果以增量返回并由主控合并。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[杭州微链 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/weilian-ai-application-development-2915481/)
