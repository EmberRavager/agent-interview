# 业务场景设计 · 36 题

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

## 176　手写体和印刷体如何分别处理？

**AI 参考回答**　先区分版面与文字类型，选择相应 OCR 模型，低置信度字段保留原图并人工核验。

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

## 177　同一个工作流应该全程使用同一模型吗？

**AI 参考回答**　对每个步骤分开评测。简单抽取用低成本模型，复杂推理升级，比较整体延迟和准确率。

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

## 223　自动创作漫剧的 Agent 拆成哪些节点？

**AI 参考回答**　剧本拆场、角色设定、分镜、素材生成、配音合成和成片检查。按镜头存版本，局部失败可重做。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 224　如何让漫剧人物和画风跨镜头保持一致？

**AI 参考回答**　建立角色参考图和风格规范，沿用一致的生成配置，按镜头核验身份特征与色调。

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
