# 业务场景设计 · 57 题

[专题目录](README.md) · [面经来源](sources.md)

## 081　用户要周末去南京两天，行程 Agent 如何编排工具？

**AI 参考回答**　先确认日期、出发地和偏好，再查交通、天气与开放时间，按距离排路线。工具故障时标注缺失信息，避免虚构班次。

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

## 082　行程第二天下雨，怎么改计划？

**AI 参考回答**　定位受影响的户外活动，优先换成同区域室内选项。重查开放时间和交通，已预约的项目经用户确认再变更。

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

## 083　两天的行程临时压成一天，如何调整？

**AI 参考回答**　先确认必去项目和返程时间，按优先级与路程重新排程。说明舍弃项目和退改成本，保留可执行的时间余量。

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

## 084　用户只说想吃点好的，澄清到什么程度可以停？

**AI 参考回答**　先问地点与忌口，再根据候选差异追问预算或口味。已有可行选项且剩余偏好不影响安全和可行性时给出选择。

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

## 085　设计保险理赔 Agent，工具依赖如何安排？

**AI 参考回答**　先核验身份和保单，再抽取材料并检查完整性。责任认定后交给规则引擎计算，审批通过才能发起支付。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

## 086　理赔资料不全，Agent 怎样引导用户补交？

**AI 参考回答**　对照险种要求生成缺失清单，解释每份材料的用途和要求。保存已通过项，补交后只重查受影响部分。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

## 087　理赔人多轮对话中修改了说法，已有结论怎么办？

**AI 参考回答**　保留前后版本和证据，标记依赖旧事实的结论失效。从受影响的节点重算，重大矛盾交人工核实。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

## 088　理赔金额算错了，怎么校验和兜底？

**AI 参考回答**　模型提取字段，规则引擎按保单版本计算。独立复核免赔额、上限和单位，金额不一致时冻结支付并交人工。

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

## 089　正常查询也能取数，数据分析 Agent 增加了什么价值？

**AI 参考回答**　例如业务人员原来要描述口径、等人写 SQL、再改筛选条件。让助手负责澄清和查询后，用同一批需求比较从提问到拿到正确结果的时间，同时检查错误率和人工介入率。

[58 同城 · 牛客 · 帖子](https://www.nowcoder.com/discuss/941138590514356224?sourceSSR=post)

## 090　表很多时，从需求到生成 SQL 要经过哪些步骤？

**AI 参考回答**　先明确指标、时间范围和粒度，再检索表结构、关联键与口径。生成 SQL 后校验权限和执行计划，只读限量执行并核对结果。

[58 同城 · 牛客 · 帖子](https://www.nowcoder.com/discuss/941138590514356224?sourceSSR=post)

## 175　文档处理工作流哪些环节值得调用大模型？

**AI 参考回答**　解析、格式转换和硬规则交给代码，语义分类、跨字段理解和歧义消解交给模型。

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

## 177　同一个工作流应该全程使用同一模型吗？

**AI 参考回答**　对每个步骤分开评测。简单抽取用低成本模型，复杂推理升级，比较整体延迟和准确率。

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

## 223　自动创作漫剧的 Agent 拆成哪些节点？

**AI 参考回答**　剧本拆场、角色设定、分镜、素材生成、配音合成和成片检查。按镜头存版本，局部失败可重做。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 225　怎样设计能适应玩家打法的游戏 BOSS？

**AI 参考回答**　统计玩家近期行动，更新战术偏好，在受限动作集内选择反制策略，控制适应速度并保留可反制窗口。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 226　如何证明游戏 Agent 改善体验而非只增加难度？

**AI 参考回答**　按玩家水平分组，在胜率相近时比较策略多样性、重复游玩率及公平性感受。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 235　手动操作入口和 Agent Chat 如何分工？

**AI 参考回答**　聊天适合澄清意图与串联任务，表单适合精确编辑和确认。共用后端校验与任务状态。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 239　怎样设计自动生成测试用例的 Agent？

**AI 参考回答**　抽取需求与边界条件，建立覆盖矩阵，生成带预期结果的用例，去重并试跑后由测试人员复核。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-test-development-second-round-2915577/)

## 258　杂乱文档如何稳定抽取为 JSON？

**AI 参考回答**　先恢复版面，再分段抽取并附证据位置。合并时校验类型和跨字段一致性，缺失字段留空。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 259　抽取文档哪些字段由 Prompt 决定吗？

**AI 参考回答**　先由业务定义字段、类型和必填规则。提示词负责说明语义，代码按契约校验结果。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 260　天气与穿搭 Skill 如何设计？

**AI 参考回答**　确认地点、日期和活动，调用天气工具，结合温度、降水和偏好给分层建议，标明预报时效。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 286　投资理财课程的智能客服怎样设计？

**AI 参考回答**　检索经审核的课程资料，接入订单和售后工具。明确课程信息与投资建议边界，高风险问题转人工。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 287　员工不信任智能客服，如何推进使用？

**AI 参考回答**　先做坐席辅助，展示依据并允许人工修改。小范围对比正确率、处理时间和投诉后再扩大权限。

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

## 309　企业运维 Agent 如何结合知识库、监控和命令定位故障？

**AI 参考回答**　用告警锁定服务与时窗，查指标、变更和手册，运行获准的只读诊断，按时间线给证据。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 310　通用 Agent 改成垂直领域工具要动哪些部分？

**AI 参考回答**　替换术语和知识源，接入业务工具与授权规则，用领域失败案例重建验收标准。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

## 322　服装批发 Agent 怎么回答货款和运费？

**AI 参考回答**　确认款号、数量和地区，查阶梯价格与物流规则，由程序计算合计，列明价格有效期。

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

## 323　模型算出的报价会亏损，还应该发给客户吗？

**AI 参考回答**　先暂停发送，由定价服务核验成本和最低价。低于政策底线须审批，不能由模型自行承诺。

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

## 324　怎样用 AI IDE 做集装箱家具装载量计算器？

**AI 参考回答**　统一尺寸单位，区分体积上限和实际排布。枚举允许方向并考虑承重与间隙，展示结果假设。

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

## 325　装载量工具五天后交付，还需补哪些工作？

**AI 参考回答**　先确认计算规则，再用真实装箱案例和边界值验算，完成输入校验、部署、使用说明与验收。

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

## 326　怎样按用户 ID 查笔记并生成点赞排行榜？

**AI 参考回答**　作者索引分页查笔记，点赞事件去重后更新有序集合，定期以明细重算校正排名。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 327　如何定时给全体用户发系统消息？

**AI 参考回答**　定时任务只发布一份公告，按受众和有效期拉取。单独存已读记录，推送按批限速。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 433　三场复盘会要把最长的移到周四并避开客户会，先调哪些工具？

**AI 参考回答**　先只读查询复盘列表、时长和相关日历，再用最长会议的参会人与时长找候选空档，确认后改期。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 434　用户把周四改成周五，迟到的周四查询结果还要吗？

**AI 参考回答**　复用仍有效的会议列表和参会人，把周四的候选时间作废，新结果须匹配当前计划版本。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 435　用户确认一小时的会议后，组织者改成了九十分钟，能直接更新吗？

**AI 参考回答**　旧确认已不覆盖新时长。重新读取日历，校验冲突，向用户展示变更后再次确认。

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

## 451　智能客服如何处理退换货？

**AI 参考回答**　查身份、订单和售后政策，核对商品状态与时限，生成方案。用户确认后创建售后单并跟踪物流退款。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 503　两家投标公司的联系人电话相同，能判违规吗？

**AI 参考回答**　作为风险线索保留原文和位置，排除公共代理等合理情况，关联其他证据后交人工复核。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-development-intern-second-interview-964293338499158016/)

## 513　股票资料远超上下文窗口，怎么从中筛选候选？

**AI 参考回答**　先明确筛选口径和时间点，结构化提取指标并用代码排序，模型只解释有来源的候选及数据缺口。

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-information-agent-development-2933535/)

## 552　游戏 NPC 的 RAG 怎样避免说出角色不该知道的剧情？

**AI 参考回答**　先按角色、世界线和玩家进度过滤，再检索关系与事件，生成后检查是否提前泄露剧情。

[畅唐网络 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changtang-ai-algorithm-engineer-963480906692333568/)

## 722　教育 Agent 怎样组织从诊断到练习的流程？

**AI 参考回答**　先识别知识点和错因，检索对应讲解，再分步提示并出同类题，按答题结果更新掌握度。

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

## 723　学生一次提交上百道错题，如何保留后续追问能力？

**AI 参考回答**　逐题编号并存原文，按知识点汇总错误模式。追问时按题号取回题干和演算过程。

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

## 756　面试平台引入知识图谱能改善哪一步检索？

**AI 参考回答**　把岗位、技能和先修知识关联起来，从已答题目扩展相关追问，比较覆盖率与重复率。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

## 801　智能问数出现数值偏差，怎样区分数据问题和模型问题？

**AI 参考回答**　沿源表、指标定义、生成 SQL、执行结果和自然语言逐层对账，找到首次偏离的位置。

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 802　用户说赶时间，出行客服该优先处理什么？

**AI 参考回答**　识别当前订单阶段，优先返回预计到达时间与可执行选项，延后非必要追问，不承诺无法保证的时间。

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 803　帮用户叫车去机场，工具应按什么顺序调用？

**AI 参考回答**　确认定位、机场与航站楼，查询路线、车型、价格和等待时间，用户确认后幂等下单。

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 804　高峰期运力不足时怎样避免用户反复等待？

**AI 参考回答**　说明当前等待区间和数据更新时间，给出换上车点、车型或其他交通方式的成本，变更需确认。

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 827　硬件 Agent 的端侧和云端怎么划分职责？

**AI 参考回答**　设备端做实时控制、安全限位和离线操作，云端做复杂规划。端侧对所有下发动作再次校验。

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

## 828　硬件设备弱网时，怎样避免恢复连接后执行过期动作？

**AI 参考回答**　指令携带序号和有效期，断线时切到本地安全模式，重连先同步真实状态再决定是否继续。

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

## 829　设备实时数据接入 Agent 怎么保证时效？

**AI 参考回答**　给采样加时间戳和序号，按场景设可接受延迟，执行动作前检查读数新鲜度并重新确认关键状态。

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

## 834　审阅文档并标注风险的 Agent 怎么设计？

**AI 参考回答**　分段定位条款，检索适用规则，输出原文位置、风险依据和建议修订，冲突或高风险项交人工复核。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 844　车载助手如何处理打开空调并调到 24 度的指令？

**AI 参考回答**　拆成开关和目标温度，检查分区与设备能力，按依赖执行并读取实际状态，部分成功时明确反馈。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 845　车辆剩余电量不足以跑完全程，规划助手怎么调整路线？

**AI 参考回答**　结合实时能耗和安全余量估算可达范围，把充电站可用性、排队与绕行成本纳入路线并提供备选。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 858　如何区分用户问退款流程还是查询退款进度？

**AI 参考回答**　前者走政策说明，后者需要订单状态。结合订单上下文和动作时态分类，低置信时直接询问。

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-development-938177363366395904/)

## 881　企业问数平台怎样区分查指标、问口径和追问？

**AI 参考回答**　结合上一轮指标与筛选条件提取意图，口径走指标字典，查数走查询引擎，歧义时先补齐时间和粒度。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

## 882　生成的 SQL 能执行，如何判断业务含义正确？

**AI 参考回答**　核对指标公式、关联基数和时间范围，在已知结果的小表上验证聚合值，并检查异常空结果。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

## 900　NL2SQL 检索出的表结构太长怎么办？

**AI 参考回答**　先选相关表，再筛列和少量值样例，保留连接路径与指标口径。缺字段时定向补查元数据。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-company-ai-agent-application-2923282/)

## 903　用户指着仪表盘问这个灯是什么意思，助手怎样回答？

**AI 参考回答**　确认车型、图标和颜色，结合车辆状态检索对应手册。无法确定时请求补充信息，涉及安全时优先提示按手册处理。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 915　网页生成 Agent 迁移到穿戴设备研发，哪些能力可以复用？

**AI 参考回答**　复用需求解析、任务调度和检查循环，替换为设备组件、交叉编译、模拟器和真机功耗测试。

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 988　商品审核什么时候需要 Agent 而非一次多模态分类？

**AI 参考回答**　若要查类目政策、核对资质和历史记录，可由 Agent 收集证据。单一视觉标签用分类模型更直接。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
