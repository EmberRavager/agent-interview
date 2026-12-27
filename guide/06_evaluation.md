# 评测与优化 · 47 题

[专题目录](README.md) · [面经来源](sources.md)

## 051　如何设计 Agent 的评测集并维护 Golden Set？

**AI 参考回答**　按任务类型和风险抽样，为每题写验收条件与可接受结果。人工复核并版本化，保留稳定核心集和新增故障集。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 052　AI 生成的评测数据如何保证质量和覆盖度？

**AI 参考回答**　要求每题关联可核对的原文和验收条件，过滤近重复与歧义题。按场景抽样人工复核，再用真实故障检查覆盖缺口。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 053　指标很多，怎样选出最能体现业务目标的一项？

**AI 参考回答**　从用户最终目标倒推主指标，例如符合约束的任务完成率。再用成本、时延和安全指标限制副作用。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 054　评测集覆盖不全，怎么发现遗漏？

**AI 参考回答**　按意图、用户群和失败原因分桶，比较线上占比与测试集覆盖。优先补高损失和高频缺失场景，保留独立测试样本。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 055　如何用模型辅助人工评测，关注哪些指标？

**AI 参考回答**　用规则检查结构化结果，用评审模型按量表评价开放回答。与人工复核集比较一致率，交换答案顺序测位置偏差，争议样本交回人工。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 056　RAGAS 评测出现 NaN 怎么查？

**AI 参考回答**　先排查空上下文、缺失标注、分母为零和评审输出解析失败。单列无效样本比例，修复后重算，避免混淆评测故障与答题失败。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

## 057　换了更强的模型，任务完成率反而下降，怎么定位？

**AI 参考回答**　固定测试集和工具版本，对同一批失败任务比较新旧轨迹的首次分歧。先看工具选择、参数格式和停止时机，再单独替换可疑配置复测，按场景报告退化。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 058　怎样证明提升来自运行时，而非换模型或测试集泄漏？

**AI 参考回答**　锁定模型、提示和工具版本，只替换运行时。使用未参与开发的独立样本，排查重复数据，配对重复测试并报告差异。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/932565368587976704?sourceSSR=post)

## 059　单 Agent 与多 Agent 怎样做对照评测？

**AI 参考回答**　给两套方案同样的任务、工具权限和总预算，重复测量完成率、耗时和成本。单列交接错误和并行带来的收益。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932315325276618752?sourceSSR=post)

## 060　怎么量化意图识别有没有分对？

**AI 参考回答**　建立人工标注意图集，按类别统计精确率、召回率与混淆矩阵。对低置信度样本另看澄清后的正确率。

[迅雷 · 牛客 · 帖子](https://www.nowcoder.com/discuss/932392798559432704?sourceSSR=post)

## 136　怎样评测一个 Skill 写得好不好？

**AI 参考回答**　分别评估该触发时能否选中、不该触发时是否误用、执行后任务是否通过验收。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 142　Agent 任务完成率的分母和分子怎么算？

**AI 参考回答**　先定义有效任务集合及成功条件，再按任务 ID 去重。明确超时、取消与人工接管如何计入。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 143　任务完成率和研发实际采纳率为什么会不同？

**AI 参考回答**　自动验收可能遗漏可维护性或业务限制。对齐同一批任务，抽查通过但未采纳的案例。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 144　线上 Bad Case 怎样自动发现并反哺迭代？

**AI 参考回答**　从异常、用户纠正和低评分采样，按轨迹聚类归因。人工核实后转成可重放的回归用例。

[未披露 · 牛客 · 帖子](https://www.nowcoder.com/discuss/959423549393965056?sourceSSR=post)

## 178　Prompt 迭代哪些步骤可以自动化？

**AI 参考回答**　模型提出候选版本，固定样本自动回归，人工抽查边界案例。保留独立测试集和回滚版本。

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

## 193　真实对话 Trace 如何用于改进 Agent、Skill 和 CLI？

**AI 参考回答**　脱敏保存关键输入、工具响应与版本，将问题轨迹转成可重放样例，对比修改前后表现。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 194　怎样把业务 Oncall 问题沉淀为评测案例？

**AI 参考回答**　提炼触发条件、最小输入、预期结果和禁止动作。复现原故障后加入回归集。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 195　人工 Review 评测集时应剔除什么？

**AI 参考回答**　去除重复、信息不足、答案不可核实和已失效样本，记录保留数量及场景分布。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 196　怎样统计工具调用次数、成功率和禁用工具使用？

**AI 参考回答**　以调用 ID 记录尝试与最终结果，按策略版本检查违规请求，区分被拦截与实际执行。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 197　如何把确定性指标和模型评审组合成报告？

**AI 参考回答**　硬性安全规则先判否决，再按场景列质量分、成本和失败样例，避免平均分掩盖严重问题。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 198　怎样针对低分样本优化某个 Skill？

**AI 参考回答**　回放失败路径，区分触发、步骤说明和脚本缺陷。只改变相关部分，并用相邻场景验证泛化。

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 206　Agent 上线后除了业务效果，还监控什么？

**AI 参考回答**　关注尾延迟、任务成本、工具失败率、人工接管率、越权拦截和任务积压。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 207　怎样定位 Agent 的耗时环节？

**AI 参考回答**　按一次任务的关键路径分解排队、检索、模型首字与生成、工具等待和重试时间。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2928966/)

## 233　用户点赞与点踩能否证明回答质量改善？

**AI 参考回答**　反馈人群存在选择偏差。观察反馈覆盖率、抽检未反馈样本，并联合任务成功率判断。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 240　测开岗位如何保障 Agent 产品质量？

**AI 参考回答**　组合组件单测、工具契约测试、端到端任务评测和线上监控，覆盖随机波动与安全边界。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-test-development-second-round-2915577/)

## 247　工具调用次数减少，为什么 token 消耗反而上升？

**AI 参考回答**　单次工具结果更长、历史重复发送或模型生成变长都可能抵消次数下降。按轮拆分输入输出验证。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 248　长任务增加 Harness 就一定省 token 吗？

**AI 参考回答**　规则和验证也有开销。对照相同任务的成功率、平均重试和每次成功的总 token 再判断。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 249　Hit@K、Recall@K 和 MRR 分别衡量什么？

**AI 参考回答**　依次看前 K 是否命中、相关项覆盖比例和首个正确结果排名的倒数均值。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 252　怎样找到召回率提升最大的那项改动？

**AI 参考回答**　固定查询与标注，逐项关闭优化做消融，比较同一预算下的召回变化并检查交互效应。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 253　好案例和坏案例都要回流吗？

**AI 参考回答**　好案例保护既有能力，坏案例补故障覆盖。标注审核后分配到训练或评测用途，避免泄漏。

[携程 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/ctrip-agent-first-round-2928075/)

## 273　意图准确率从 70% 到 88%，怎么证明？

**AI 参考回答**　固定独立标注集与判定口径，公开样本量和各类错例。提升为 18 个百分点，另报高风险误触发。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 274　操作步骤减少约 60% 是如何计算的？

**AI 参考回答**　统一起点和完成条件，按任务对比前后人工步骤，用减少量除以原步骤数，计入失败返工。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-first-round-931526208536182784/)

## 294　Agent 自进化系统的轨迹层和知识层各存什么？

**AI 参考回答**　轨迹层保留任务事件、输入和结果，知识层存验证过的可复用规则与来源，两者通过样本 ID 关联。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 295　自进化什么时候触发，产物怎样上线？

**AI 参考回答**　从重复失败或人工纠正触发，提出规则、提示或 Skill 候选。离线回归和审核后小流量发布。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 297　如何判断测试报告覆盖了本次需求改动？

**AI 参考回答**　把改动点映射到验收条件和测试 ID，报告列出已测、未测及失败证据，人工抽查边界。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 298　新功能没有历史工单，如何设计测试？

**AI 参考回答**　从需求、接口契约和状态迁移推导正常、边界与异常用例，再用试用反馈补齐。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 299　相同查询由两个 QA 执行，报告必须逐字相同吗？

**AI 参考回答**　固定数据快照、权限和配置，比较关键事实、用例覆盖和结论。自然语言表述可不同。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 300　测试环境变化导致结果波动，如何控制？

**AI 参考回答**　记录依赖、模型、数据与参数版本，隔离外部状态，重放关键响应并多次报告波动。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-agent-development-first-round-2924661/)

## 329　如何证明 goal loop 提升了任务效果？

**AI 参考回答**　在相同预算和验收脚本下开关循环，对比最终通过率、额外轮次与误判完成比例。

[上海某中厂 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/company-agent-development-2939011/)

## 336　人工归因 Agent 失败时怎么统一标准？

**AI 参考回答**　定义首个致错步骤和分类样例，双人独立标注，分歧复审，报告一致性和未分类比例。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 337　自动生成评测集怎样确保引用的是正确信息？

**AI 参考回答**　锁定来源版本，要求生成样本关联证据片段，再逐项核验答案是否能从证据推出。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 438　只比对工具序列和只检查最终状态分别会漏掉什么？

**AI 参考回答**　序列匹配可能误伤等价解法，也可能忽略写入失败。终态检查可能漏掉途中的越权和重复操作。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 439　如何重复测试用户确认后组织者突然改时长的场景？

**AI 参考回答**　用可控日历模拟器，在确认后写入前注入版本变化，断言旧写入被拒绝且系统再次请求确认。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 440　任务分组下微平均和宏平均为什么可能改变排名？

**AI 参考回答**　微平均按全部样本计成功率，宏平均给每组相同权重。大组改善、小组退化时排序可能相反。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 441　三组样本量为 80、10、10，成功数从 76、7、6 变成 79、8、3，应该发布吗？

**AI 参考回答**　微平均从 89% 升到 90%，宏平均从 75% 降到约 69.6%。冲突恢复从 6/10 跌到 3/10。先暂停全量发布，补测这一高风险组，区分稳定退化和小样本波动。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 442　模型和工具描述一起换了，回归预算有限如何归因？

**AI 参考回答**　在高风险样本上交叉测试新旧模型与描述四种组合，定位单因素及交互效应，再按预先设定的门槛放行。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 458　LLM 评审可能偏好哪些答案，怎样修正？

**AI 参考回答**　检查位置、长度、文风和同模型偏好。交换顺序、盲化来源并用人工样本校准评分量表。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)
