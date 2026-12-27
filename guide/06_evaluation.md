# 评测与优化 · 78 题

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

## 504　准确率从 72% 到 91%，你个人的改动贡献多少？

**AI 参考回答**　在同一评测集上回退该改动，重复比较配对差异。存在模块交互时说明无法简单分摊。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-development-intern-second-interview-964293338499158016/)

## 523　离线得分提高，线上却只会迎合和回避操作，怎么查？

**AI 参考回答**　抽样对比真实任务结果与评审分数，检查评分是否偏好语言风格，加入必须行动与应拒绝的对照样本。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 524　怎样沿责任链定位最早的 Agent 错误？

**AI 参考回答**　按时间检查输入证据、决策、动作和终态，替换可疑步骤的输出重跑，验证它是否改变后续失败。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 566　如何从会话 ID 找回每次模型调用的开销？

**AI 参考回答**　将会话关联到多个 trace，在模型跨度记录输入输出用量、模型版本和延迟，按请求聚合并计入重试。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

## 592　排查 Agent 需要保存完整内部推理吗？

**AI 参考回答**　记录可观察的输入摘要、工具请求、返回状态、证据与验收结果即可。敏感字段脱敏并控制访问。

[众安信科 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zhongan-xinke-flink-agent-2945976/)

## 595　金融问答评测集要覆盖哪些特殊情况？

**AI 参考回答**　覆盖时点、币种、单位、公告修订及无答案样本。用确定规则核对数值与来源，人工复核解释。

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

## 600　为什么用每次任务成本衡量 Agent，而非单次调用价格？

**AI 参考回答**　同一任务可能多轮推理、重试和调用外部服务。按成功交付分摊所有尝试的成本才便于比较。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E9%80%9A%E7%94%A8-agent-three-rounds-963452523304456192/)

## 623　优化执行时间后如何确认没有牺牲质量？

**AI 参考回答**　用相同输入、资源和验收条件复测，比较耗时分位数、失败率、成本和人工接管情况。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

## 624　Agent 需要输出结构化评分，怎样设计评分字段？

**AI 参考回答**　每维包含分值、评分依据和证据引用，约束范围与缺失值。总分由代码按固定权重计算。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

## 625　如何公平比较两套 Agent 的 Benchmark？

**AI 参考回答**　对齐初始环境、权限和预算，随机化运行顺序并多次重复，以任务结果和资源消耗共同评估。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

## 626　自动研究流程里如何比较两个 Skill？

**AI 参考回答**　冻结数据与模型，记录实验假设、版本、输入和产物。交叉运行相同任务，检查成功样例和差异案例。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-2944754/)

## 653　把该转人工的问题错判为自动处理，如何发现？

**AI 参考回答**　重点统计应转人工样本的漏转率和损失，审查实际自动处理记录，敏感类别增加独立拦截。

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

## 654　怎样分别量化 query 改写和 rerank 的贡献？

**AI 参考回答**　跑原始、仅改写、仅重排和两者同时启用四组，分别比较候选覆盖、排名和最终答案。

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

## 655　如何验证备用模型降级真的可用？

**AI 参考回答**　注入限流、超时和服务不可用，核对切换与恢复，再比较备用路径的任务完成率和错误类型。

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

## 669　知识库命中率、引用准确率和回答准确率怎么区分？

**AI 参考回答**　命中看候选里有没有目标证据，引用看所标资料是否支持断言，回答看最终结论是否正确。

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

## 670　测得接口 P95 约 500ms，如何解释测量口径？

**AI 参考回答**　说明起止点、样本数、并发和缓存状态，按请求耗时取第 95 百分位，单列失败与超时。

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

## 674　工具描述修改后如何验证历史任务没退化？

**AI 参考回答**　固定模型和工具实现，按旧版与新版配对回放，比较误选、漏选、成功率和新增失败样本。

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-first-2942408/)

## 704　线上无法逐条标注，怎么观察检索质量？

**AI 参考回答**　记录候选、引用和用户改问行为，按意图分层抽检。点击只能当线索，定期用标注集回放。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

## 707　忠实度评测怎么建立金标并检查判分稳定性？

**AI 参考回答**　标记每条断言的支持证据，双人复核分歧。固定样本多次判分，比较一致率和相对人工的误差。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-llm-application-algorithm-949374159144902656/)

## 724　如何衡量动态注入上下文是否有效？

**AI 参考回答**　对同批任务比较固定与动态上下文，统计任务通过率、越权尝试、输入成本和遗漏信息数。

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

## 731　专业术语召回率 71%，如何定位漏掉的部分？

**AI 参考回答**　先定义分母是标注证据还是问题，再逐级核对原文存在、切块完整、进入候选及重排保留情况。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

## 739　怎样证明收益来自本体结构而非人工整理？

**AI 参考回答**　在同一份清洗数据上比较纯文本与本体方案，控制模型和预算，单看多跳关系题的差异。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-first-round-2938066/)

## 805　衡量出行 Agent 的服务质量，准确率之外还看什么？

**AI 参考回答**　按场景看叫车完成率、首次解决率、等待时间和转人工率，把错单、重复扣款列为风险指标。

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 823　如何比较受控编辑和直接改文件的效果？

**AI 参考回答**　同一仓库快照上配对运行，比较测试通过率、非目标文件改动、不可恢复写入和额外耗时。

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 825　用同一模型生成答案再给自己打分有什么偏差？

**AI 参考回答**　可能偏好自身风格并重复相同知识错误。用异构裁判、匿名乱序和人工金标交叉校准。

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

## 826　人工评测员意见不一致如何处理？

**AI 参考回答**　先用锚点示例对齐等级，盲评同一批样本，统计一致性，仲裁分歧并修订模糊规则。

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

## 860　模型节点除了覆盖分支，还应怎样验证异步回调？

**AI 参考回答**　构造成功、失败、超时后迟到、重复和乱序回调，断言状态只合法推进且副作用只发生一次。

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 906　座舱助手的体验怎么量化？

**AI 参考回答**　按噪声、口音和车速分组，统计唤醒误触、一次完成率、响应时间、打断成功率及高风险误操作。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 931　两位同事各做一套 RAG，负责人如何决定上线哪套？

**AI 参考回答**　同一语料快照盲测，先过权限与正确性门槛，再比较尾延迟、更新时效、单位成本和维护负担。

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-cloud-ai-application-first-round-2913841/)

## 933　代码助手加载的内部知识有没有被实际采纳，如何衡量？

**AI 参考回答**　关联检索记录、生成补丁和最终合并差异，抽检知识是否正确应用，并观察后续返工。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

## 934　多花一分钟能提高二三十个百分点准确率，怎么决定是否接受？

**AI 参考回答**　按错误代价和等待容忍度分层，高风险任务走深校验，简单请求先快答，观察完成率与放弃率。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-agent-backend-third-round-931476137576845312/)

## 995　怎样把人工失败归因逐步自动化？

**AI 参考回答**　先定义互斥的首错阶段，用轨迹规则识别确定性故障，再让模型辅助分类，低置信样本交人复核。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-ai-agent-qiuzhao-931015480939204608/)
