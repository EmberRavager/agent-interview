# 业务场景设计 · 57 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 10 题](#easy) → [中等 · 29 题](#medium) → [困难 · 18 题](#hard)

<a name="easy"></a>

## 简单 · 10 题

### 084　用户只说想吃点好的，澄清到什么程度可以停？

**简单 · AI 参考回答**　**剩下的答案已经不会改变推荐是否可行时，就该停止追问，先给用户可选项。**

先问地点与忌口，再根据候选差异追问预算或口味。已有可行选项且剩余偏好不影响安全和可行性时给出选择。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

### 175　文档处理工作流哪些环节值得调用大模型？

**简单 · AI 参考回答**　**模型最值得用在需要理解语义、又难以用固定规则表达的环节。**

解析、格式转换和硬规则交给代码，语义分类、跨字段理解和歧义消解交给模型。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

### 177　同一个工作流应该全程使用同一模型吗？

**简单 · AI 参考回答**　**没必要，模型选择应取决于每一步的错误代价、质量要求和延迟预算。**

对每个步骤分开评测。简单抽取用低成本模型，复杂推理升级，比较整体延迟和准确率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 多智能体路由](https://docs.langchain.com/oss/python/langchain/multi-agent/router)
- 开源实现　[RouteLLM 控制器](https://github.com/lm-sys/RouteLLM/blob/main/routellm/controller.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

### 235　手动操作入口和 Agent Chat 如何分工？

**简单 · AI 参考回答**　**聊天负责把模糊需求变成方案，手动入口负责精确编辑、核对和确认。**

聊天适合澄清意图与串联任务，表单适合精确编辑和确认。共用后端校验与任务状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[蚂蚁 Ant Design](https://github.com/ant-design/ant-design/blob/master/README-zh_CN.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

### 259　抽取文档哪些字段由 Prompt 决定吗？

**简单 · AI 参考回答**　**字段由下游业务契约决定，提示词负责告诉模型如何从原文识别这些字段。**

先由业务定义字段、类型和必填规则。提示词负责说明语义，代码按契约校验结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Pydantic · 字段与模型级校验](https://docs.pydantic.dev/latest/concepts/validators/)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 260　天气与穿搭 Skill 如何设计？

**简单 · AI 参考回答**　**先取得对应地点和时段的天气，再结合活动强度、体感和降雨风险给穿搭建议。**

先确认地点、日期和室内外活动，再查体感温度、降水和风力。结合用户怕冷等偏好给出分层穿搭，说明预报时间。预报不可用时提供条件建议，别编造气温。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Agent Skills · 文件规范](https://agentskills.io/specification)
- 开源实现　[Deep Agents · 技能元数据解析与按需加载](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/middleware/skills.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 DeerFlow · 主控、子任务、沙箱与记忆](https://github.com/bytedance/deer-flow/blob/main/README_zh.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 287　员工不信任智能客服，如何推进使用？

**简单 · AI 参考回答**　**我会先让客服在能查证、能修改、能拒绝的场景里试用，再依据实际错误逐步扩大自动化范围。**

先做坐席辅助，展示依据并允许人工修改。小范围对比正确率、处理时间和投诉后再扩大权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangSmith · 离线和在线评测](https://docs.langchain.com/langsmith/evaluation-concepts)
- 开源实现　[LangSmith · 运行与聚合评估器](https://github.com/langchain-ai/langsmith-sdk/blob/main/python/langsmith/evaluation/_runner.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 503　两家投标公司的联系人电话相同，能判违规吗？

**简单 · AI 参考回答**　**电话相同只能触发进一步核查，单凭这一点无法认定违规。**

同号只能作为核查线索。记录号码在原文中的位置、字段含义和文件版本，排查公共代理电话或模板误填。再按招标规则核对其他独立证据，交有权限的人员认定。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyMuPDF · 文本定位与高亮](https://pymupdf.readthedocs.io/en/latest/recipes-text.html)
- 开源实现　[PyMuPDF · search_for 和高亮标注](https://github.com/pymupdf/PyMuPDF/blob/main/src/__init__.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-development-intern-second-interview-964293338499158016/)

### 802　用户说赶时间，出行客服该优先处理什么？

**简单 · AI 参考回答**　识别当前订单阶段，优先返回预计到达时间与可执行选项，延后非必要追问，不承诺无法保证的时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Maps 路线](https://developers.google.com/maps/documentation/routes/compute_route_directions)
- 开源实现　[Google Maps 路线参数](https://github.com/googlemaps/google-maps-services-python/blob/master/googlemaps/directions.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 858　如何区分用户问退款流程还是查询退款进度？

**简单 · AI 参考回答**　前者走政策说明，后者需要订单状态。结合订单上下文和动作时态分类，低置信时直接询问。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[τ-bench · calculate_reward 核对环境状态](https://github.com/sierra-research/tau-bench/blob/main/tau_bench/envs/base.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-ai-application-development-938177363366395904/)

<a name="medium"></a>

## 中等 · 29 题

### 081　用户要周末去南京两天，行程 Agent 如何编排工具？

**中等 · AI 参考回答**　先把“周末”换成具体日期，确认出发地、返程时间和必去景点。并行查往返交通、天气、开放和预约情况，再按路程排两天行程，核对闭馆日和最晚入场时间。订票前确认费用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Maps 路线](https://developers.google.com/maps/documentation/routes/compute_route_directions)
- 开源实现　[Google Maps 路线参数](https://github.com/googlemaps/google-maps-services-python/blob/master/googlemaps/directions.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

### 082　行程第二天下雨，怎么改计划？

**中等 · AI 参考回答**　定位受影响的户外活动，优先换成同区域室内选项。重查开放时间和交通，已预约的项目经用户确认再变更。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Maps 路线](https://developers.google.com/maps/documentation/routes/compute_route_directions)
- 开源实现　[Google Maps 路线参数](https://github.com/googlemaps/google-maps-services-python/blob/master/googlemaps/directions.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

### 083　两天的行程临时压成一天，如何调整？

**中等 · AI 参考回答**　先确认必去项目和返程时间，按优先级与路程重新排程。说明舍弃项目和退改成本，保留可执行的时间余量。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Maps 路线](https://developers.google.com/maps/documentation/routes/compute_route_directions)
- 开源实现　[Google Maps 路线参数](https://github.com/googlemaps/google-maps-services-python/blob/master/googlemaps/directions.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[美团 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

### 086　理赔资料不全，Agent 怎样引导用户补交？

**中等 · AI 参考回答**　对照险种要求生成缺失清单，解释每份材料的用途和要求。保存已通过项，补交后只重查受影响部分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Pydantic · 字段与模型级校验](https://docs.pydantic.dev/latest/concepts/validators/)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

### 089　正常查询也能取数，数据分析 Agent 增加了什么价值？

**中等 · AI 参考回答**　例如业务人员原来要描述口径、等人写 SQL、再改筛选条件。让助手负责澄清和查询后，用同一批需求比较从提问到拿到正确结果的时间，同时检查错误率和人工介入率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)
- 开源实现　[LangChain 数据库工具](https://github.com/langchain-ai/langchain-community/blob/main/libs/community/langchain_community/utilities/sql_database.py)
- 论文与评测　[BIRD](https://arxiv.org/abs/2305.03111)（摘要）真实数据库上的文本转 SQL 需考虑值与业务知识。
- 国内开发实践　[飞致云 SQLBot](https://github.com/dataease/SQLBot/blob/main/README.md)

[58 同城 · 牛客 · 帖子](https://www.nowcoder.com/discuss/941138590514356224?sourceSSR=post)

### 239　怎样设计自动生成测试用例的 Agent？

**中等 · AI 参考回答**　抽取需求与边界条件，建立覆盖矩阵，生成带预期结果的用例，去重并试跑后由测试人员复核。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[SWE-bench · 评测环境与结果分类](https://www.swebench.com/SWE-bench/guides/evaluation/)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-bench · 真实仓库问题解决](https://arxiv.org/html/2310.06770v1)（正文选读）SWE-bench 同时检查缺陷是否修好以及原来通过的测试是否回退。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-test-development-second-round-2915577/)

### 258　杂乱文档如何稳定抽取为 JSON？

**中等 · AI 参考回答**　先恢复版面，再分段抽取并附证据位置。合并时校验类型和跨字段一致性，缺失字段留空。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 286　投资理财课程的智能客服怎样设计？

**中等 · AI 参考回答**　检索经审核的课程资料，接入订单和售后工具。明确课程信息与投资建议边界，高风险问题转人工。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[FinBen · 金融任务评测](https://arxiv.org/html/2402.12659v1)（正文选读）FinBen 覆盖多类金融任务，领域测评仍需补充具体业务规则。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[九方智投 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jiufang-ai-app-first-round-2928403/)

### 310　通用 Agent 改成垂直领域工具要动哪些部分？

**中等 · AI 参考回答**　替换术语和知识源，接入业务工具与授权规则，用领域失败案例重建验收标准。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 工具接口设计与评测](https://www.anthropic.com/engineering/writing-tools-for-agents)
- 开源实现　[DeepEval · 工具序列、顺序与参数比对](https://github.com/confident-ai/deepeval/blob/main/deepeval/metrics/tool_correctness/tool_correctness.py)
- 论文与评测　[ToolBench · API 选择与任务执行](https://arxiv.org/html/2307.16789v1)（正文选读）ToolLLM 研究 API 检索与多步调用，接口字段名应以实际 SDK 为准。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 322　服装批发 Agent 怎么回答货款和运费？

**中等 · AI 参考回答**　确认款号、数量和地区，查阶梯价格与物流规则，由程序计算合计，列明价格有效期。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python Decimal](https://docs.python.org/3/library/decimal.html)
- 开源实现　[CPython Decimal](https://github.com/python/cpython/blob/main/Lib/_pydecimal.py)
- 论文与评测　[Decimal 测试](https://github.com/python/cpython/blob/main/Lib/test/test_decimal.py)（测试选读）检查精度、舍入与异常。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

### 323　模型算出的报价会亏损，还应该发给客户吗？

**中等 · AI 参考回答**　先暂停发送，由定价服务核验成本和最低价。低于政策底线须审批，不能由模型自行承诺。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

### 325　装载量工具五天后交付，还需补哪些工作？

**中等 · AI 参考回答**　先确认计算规则，再用真实装箱案例和边界值验算，完成输入校验、部署、使用说明与验收。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OR-Tools 装箱](https://developers.google.com/optimization/pack/bin_packing)
- 开源实现　[OR-Tools 二维装箱](https://github.com/google/or-tools/blob/stable/examples/python/knapsack_2d_sat.py)
- 论文与评测　[OR-Tools 二维装箱测试](https://github.com/google/or-tools/blob/stable/ortools/sat/2d_packing_brute_force_test.cc)（测试选读）用小规模案例检查几何可行性，不能替代三维实物验收。
- 国内开发实践　[Hello 算法 回溯](https://www.hello-algo.com/chapter_backtracking/backtracking_algorithm/)

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

### 326　怎样按用户 ID 查笔记并生成点赞排行榜？

**中等 · AI 参考回答**　作者索引分页查笔记，点赞事件去重后更新有序集合，定期以明细重算校正排名。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 有序集合](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
- 开源实现　[Redis zset](https://github.com/redis/redis/blob/unstable/src/t_zset.c)
- 论文与评测　[Redis 有序集合测试](https://github.com/redis/redis/blob/unstable/tests/unit/type/zset.tcl)（测试选读）检查按分数筛选和排名。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 433　三场复盘会要把最长的移到周四并避开客户会，先调哪些工具？

**中等 · AI 参考回答**　先查三场复盘的起止时间和时区，按实际时长选最长者。用组织者、参会人及客户会所在日历查周四忙闲，找足够长的连续空档。展示改期影响，确认后再提交更新。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Calendar 空闲](https://developers.google.com/calendar/api/v3/reference/freebusy/query)
- 开源实现　[Calendar API 描述](https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/calendar.v3.json)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 434　用户把周四改成周五，迟到的周四查询结果还要吗？

**中等 · AI 参考回答**　复用仍有效的会议列表和参会人，把周四的候选时间作废，新结果须匹配当前计划版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Calendar](https://developers.google.com/calendar/api/v3/reference/events/update)
- 开源实现　[Calendar API 描述](https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/calendar.v3.json)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 451　智能客服如何处理退换货？

**中等 · AI 参考回答**　查身份、订单和售后政策，核对商品状态与时限，生成方案。用户确认后创建售后单并跟踪物流退款。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 513　股票资料远超上下文窗口，怎么从中筛选候选？

**中等 · AI 参考回答**　先明确筛选口径和时间点，结构化提取指标并用代码排序，模型只解释有来源的候选及数据缺口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 参考答案的证据覆盖](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[FinBen · 金融任务评测](https://arxiv.org/html/2402.12659v1)（正文选读）FinBen 覆盖多类金融任务，领域测评仍需补充具体业务规则。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huayu-information-agent-development-2933535/)

### 722　教育 Agent 怎样组织从诊断到练习的流程？

**中等 · AI 参考回答**　先识别知识点和错因，检索对应讲解，再分步提示并出同类题，按答题结果更新掌握度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

### 723　学生一次提交上百道错题，如何保留后续追问能力？

**中等 · AI 参考回答**　逐题编号并存原文，按知识点汇总错误模式。追问时按题号取回题干和演算过程。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 记忆类型、写入时机与存储](https://docs.langchain.com/oss/python/langgraph/memory)
- 开源实现　[Mem0 · add、search、update 和 history](https://github.com/mem0ai/mem0/blob/main/mem0/memory/main.py)
- 论文与评测　[LongMemEval · 更新、时序与拒答测试](https://arxiv.org/html/2410.10813v1)（正文选读）基准覆盖跨会话、时间推理、事实更新和信息不足时的拒答等能力。
- 国内开发实践　[字节 DeerFlow · 记忆更新防抖、隔离与异常处理](https://github.com/bytedance/deer-flow/blob/main/docs/guide/memory.md)

[网易有道 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-youdao-agent-2937970/)

### 756　面试平台引入知识图谱能改善哪一步检索？

**中等 · AI 参考回答**　把岗位、技能和先修知识关联起来，从已答题目扩展相关追问，比较覆盖率与重复率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[GraphRAG · 全局问题与社区摘要](https://arxiv.org/html/2404.16130v1)（正文选读）研究比较了不同层级的社区摘要，主要面向全库归纳问题。
- 国内开发实践　[OpenSPG KAG · 图文互索引与逻辑求解](https://github.com/OpenSPG/KAG/blob/master/README_cn.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

### 803　帮用户叫车去机场，工具应按什么顺序调用？

**中等 · AI 参考回答**　确认定位、机场与航站楼，查询路线、车型、价格和等待时间，用户确认后幂等下单。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Maps 路线](https://developers.google.com/maps/documentation/routes/compute_route_directions)
- 开源实现　[Google Maps 路线参数](https://github.com/googlemaps/google-maps-services-python/blob/master/googlemaps/directions.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 804　高峰期运力不足时怎样避免用户反复等待？

**中等 · AI 参考回答**　说明当前等待区间和数据更新时间，给出换上车点、车型或其他交通方式的成本，变更需确认。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Maps 路线](https://developers.google.com/maps/documentation/routes/compute_route_directions)
- 开源实现　[Google Maps 路线参数](https://github.com/googlemaps/google-maps-services-python/blob/master/googlemaps/directions.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 827　硬件 Agent 的端侧和云端怎么划分职责？

**中等 · AI 参考回答**　设备端做实时控制、安全限位和离线操作，云端做复杂规划。端侧对所有下发动作再次校验。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS 设备影子](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

### 829　设备实时数据接入 Agent 怎么保证时效？

**中等 · AI 参考回答**　给采样加时间戳和序号，按场景设可接受延迟，执行动作前检查读数新鲜度并重新确认关键状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS 设备影子](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

### 834　审阅文档并标注风险的 Agent 怎么设计？

**中等 · AI 参考回答**　分段定位条款，检索适用规则，输出原文位置、风险依据和建议修订，冲突或高风险项交人工复核。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyMuPDF · 文本定位与高亮](https://pymupdf.readthedocs.io/en/latest/recipes-text.html)
- 开源实现　[PyMuPDF · search_for 和高亮标注](https://github.com/pymupdf/PyMuPDF/blob/main/src/__init__.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

### 844　车载助手如何处理打开空调并调到 24 度的指令？

**中等 · AI 参考回答**　拆成开关和目标温度，检查分区与设备能力，按依赖执行并读取实际状态，部分成功时明确反馈。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS 设备影子](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 881　企业问数平台怎样区分查指标、问口径和追问？

**中等 · AI 参考回答**　结合上一轮指标与筛选条件提取意图，口径走指标字典，查数走查询引擎，歧义时先补齐时间和粒度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)
- 开源实现　[LangChain 数据库工具](https://github.com/langchain-ai/langchain-community/blob/main/libs/community/langchain_community/utilities/sql_database.py)
- 论文与评测　[BIRD](https://arxiv.org/abs/2305.03111)（摘要）真实数据库上的文本转 SQL 需考虑值与业务知识。
- 国内开发实践　[飞致云 SQLBot](https://github.com/dataease/SQLBot/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

### 903　用户指着仪表盘问这个灯是什么意思，助手怎样回答？

**中等 · AI 参考回答**　确认车型、图标和颜色，结合车辆状态检索对应手册。无法确定时请求补充信息，涉及安全时优先提示按手册处理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 915　网页生成 Agent 迁移到穿戴设备研发，哪些能力可以复用？

**中等 · AI 参考回答**　复用需求解析、任务调度和检查循环，替换为设备组件、交叉编译、模拟器和真机功耗测试。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic 长任务](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- 开源实现　[SWE-bench · 修复与原有测试结果判定](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py)
- 论文与评测　[SWE-agent](https://arxiv.org/abs/2405.15793)（摘要）代理与计算机交互接口会影响软件任务表现。
- 国内开发实践　[通义 Qwen Code](https://github.com/QwenLM/qwen-code/blob/main/README.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

<a name="hard"></a>

## 困难 · 18 题

### 085　设计保险理赔 Agent，工具依赖如何安排？

**困难 · AI 参考回答**　先核验身份和保单，再抽取材料并检查完整性。责任认定后交给规则引擎计算，审批通过才能发起支付。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

### 087　理赔人多轮对话中修改了说法，已有结论怎么办？

**困难 · AI 参考回答**　保留前后版本和证据，标记依赖旧事实的结论失效。从受影响的节点重算，重大矛盾交人工核实。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangGraph · 中断、节点重入与恢复](https://docs.langchain.com/oss/python/langgraph/interrupts)
- 开源实现　[LangGraph · interrupt 和恢复值](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

### 088　理赔金额算错了，怎么校验和兜底？

**困难 · AI 参考回答**　模型只提取金额、币种和单据位置。计算服务按保单版本处理免赔额、比例、限额及舍入。用零赔付、刚过免赔额和触及上限三类样例复核。差额解释不清时暂停支付并转人工。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python Decimal](https://docs.python.org/3/library/decimal.html)
- 开源实现　[CPython Decimal](https://github.com/python/cpython/blob/main/Lib/_pydecimal.py)
- 论文与评测　[Decimal 测试](https://github.com/python/cpython/blob/main/Lib/test/test_decimal.py)（测试选读）检查精度、舍入与异常。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[小米 · 牛客 · 帖子](https://www.nowcoder.com/discuss/940357369693810688?sourceSSR=post)

### 090　表很多时，从需求到生成 SQL 要经过哪些步骤？

**困难 · AI 参考回答**　先确认指标定义、时间和粒度，再检索有权访问的表、字段与关联键。生成 SQL 后校验查询范围和代价，用只读身份限时执行。抽查一对多关联是否把同一订单金额重复累计。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)
- 开源实现　[LangChain 数据库工具](https://github.com/langchain-ai/langchain-community/blob/main/libs/community/langchain_community/utilities/sql_database.py)
- 论文与评测　[BIRD](https://arxiv.org/abs/2305.03111)（摘要）真实数据库上的文本转 SQL 需考虑值与业务知识。
- 国内开发实践　[飞致云 SQLBot](https://github.com/dataease/SQLBot/blob/main/README.md)

[58 同城 · 牛客 · 帖子](https://www.nowcoder.com/discuss/941138590514356224?sourceSSR=post)

### 223　自动创作漫剧的 Agent 拆成哪些节点？

**困难 · AI 参考回答**　剧本拆场、角色设定、分镜、素材生成、配音合成和成片检查。按镜头存版本，局部失败可重做。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Diffusers Wan](https://huggingface.co/docs/diffusers/en/api/pipelines/wan)
- 开源实现　[Wan 文生视频](https://github.com/Wan-Video/Wan2.1/blob/main/wan/text2video.py)
- 论文与评测　[Wan](https://arxiv.org/abs/2503.20314)（摘要）视频生成模型仍需针对具体任务验收。
- 国内开发实践　[通义万相](https://github.com/Wan-Video/Wan2.1/blob/main/README.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 225　怎样设计能适应玩家打法的游戏 BOSS？

**困难 · AI 参考回答**　例如玩家频繁翻滚时，提高延迟攻击的概率。用最近若干次行为估计偏好，限制策略变化速度，保留清晰的动作前摇与反制窗口。避免读取玩家尚未执行的输入。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Unity ML Agents](https://unity-technologies.github.io/ml-agents/ML-Agents-Overview/)
- 开源实现　[Unity Agent](https://github.com/Unity-Technologies/ml-agents/blob/develop/com.unity.ml-agents/Runtime/Agent.cs)
- 论文与评测　[Unity ML Agents](https://arxiv.org/abs/1809.02627)（摘要）通过模拟环境与策略交互训练智能体。
- 国内开发实践　[腾讯 Arena](https://github.com/tencent-ailab/Arena/blob/master/README.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 226　如何证明游戏 Agent 改善体验而非只增加难度？

**困难 · AI 参考回答**　按玩家水平分层随机分组，给对照组配置难度相近的固定策略。分别看通关率、战术多样性、重玩率和公平性评分。如果只是失败率上升，不能据此认定体验改善。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Unity ML Agents](https://unity-technologies.github.io/ml-agents/ML-Agents-Overview/)
- 开源实现　[Unity Agent](https://github.com/Unity-Technologies/ml-agents/blob/develop/com.unity.ml-agents/Runtime/Agent.cs)
- 论文与评测　[Unity ML Agents](https://arxiv.org/abs/1809.02627)（摘要）通过模拟环境与策略交互训练智能体。
- 国内开发实践　[腾讯 Arena](https://github.com/tencent-ailab/Arena/blob/master/README.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 309　企业运维 Agent 如何结合知识库、监控和命令定位故障？

**困难 · AI 参考回答**　用告警锁定服务与时窗，查指标、变更和手册，运行获准的只读诊断，按时间线给证据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenTelemetry · 轨迹与子跨度](https://opentelemetry.io/docs/concepts/signals/traces/)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/agent-project-deepdive-26-2949359/)

### 324　怎样用 AI IDE 做集装箱家具装载量计算器？

**困难 · AI 参考回答**　先统一尺寸和重量单位，体积相除只能给上界。让 AI IDE 生成简单排布基线，再加入允许旋转、三维不重叠、门宽、承重和装卸顺序。用能放进总体积但过不了门的样例验算。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OR-Tools 装箱](https://developers.google.com/optimization/pack/bin_packing)
- 开源实现　[OR-Tools 二维装箱](https://github.com/google/or-tools/blob/stable/examples/python/knapsack_2d_sat.py)
- 论文与评测　[OR-Tools 二维装箱测试](https://github.com/google/or-tools/blob/stable/ortools/sat/2d_packing_brute_force_test.cc)（测试选读）用小规模案例检查几何可行性，不能替代三维实物验收。
- 国内开发实践　[Hello 算法 回溯](https://www.hello-algo.com/chapter_backtracking/backtracking_algorithm/)

[蔚森科技 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/velsen-agent-2949339/)

### 327　如何定时给全体用户发系统消息？

**困难 · AI 参考回答**　定时任务只发布一份公告，按受众和有效期拉取。单独存已读记录，推送按批限速。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Kubernetes CronJob](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/)
- 开源实现　[Kubernetes CronJob](https://github.com/kubernetes/kubernetes/blob/master/pkg/controller/cronjob/cronjob_controllerv2.go)
- 论文与评测　[K8s CronJob 测试](https://github.com/kubernetes/kubernetes/blob/master/pkg/controller/cronjob/cronjob_controllerv2_test.go)（测试选读）检查调度、并发与错过执行时机的处理。
- 国内开发实践　[RocketMQ 实践](https://github.com/apache/rocketmq/blob/develop/docs/cn/best_practice.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 435　用户确认一小时的会议后，组织者改成了九十分钟，能直接更新吗？

**困难 · AI 参考回答**　不能直接改。会议从 60 分钟变为 90 分钟会影响空档和确认范围。重新读取事件，按新时长查冲突，展示差异再次确认，提交时用版本条件防止并发覆盖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Calendar 版本](https://developers.google.com/calendar/api/guides/version-resources)
- 开源实现　[Calendar API 描述](https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/calendar.v3.json)
- 论文与评测　[τ-bench · 业务状态验收与多次运行可靠性](https://arxiv.org/html/2406.12045v1)（正文选读）基准检查任务结束时的数据库状态，并用多次试验衡量稳定性。
- 国内开发实践　[字节 Eino · 审批中断与恢复实例](https://www.cloudwego.io/zh/docs/eino/quick_start/chapter_07_interrupt_resume/)

[vivo · 牛客 · 帖子](https://www.nowcoder.com/discuss/953777276263333888?sourceSSR=post)

### 552　游戏 NPC 的 RAG 怎样避免说出角色不该知道的剧情？

**困难 · AI 参考回答**　先按角色、世界线和玩家进度过滤，再检索关系与事件，生成后检查是否提前泄露剧情。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · 布尔查询与过滤条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query)
- 开源实现　[WeKnora · 限定租户与知识库的搜索](https://github.com/Tencent/WeKnora/blob/main/internal/application/service/knowledge.go)
- 论文与评测　[Generative Agents · 记忆、反思与规划](https://arxiv.org/html/2304.03442v1)（正文选读）论文用相关性、时近性与重要性组织记忆，具体权重需要按任务验证。
- 国内开发实践　[腾讯 WeKnora](https://github.com/Tencent/WeKnora/blob/main/README.md)

[畅唐网络 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/changtang-ai-algorithm-engineer-963480906692333568/)

### 801　智能问数出现数值偏差，怎样区分数据问题和模型问题？

**困难 · AI 参考回答**　用一个已知答案的小时间窗对账，依次检查源数据和刷新时间、指标定义、生成 SQL、原始结果和文字摘要。例如明细总额正确、关联后翻倍，就先查一对多关联。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)
- 开源实现　[LangChain 数据库工具](https://github.com/langchain-ai/langchain-community/blob/main/libs/community/langchain_community/utilities/sql_database.py)
- 论文与评测　[BIRD](https://arxiv.org/abs/2305.03111)（摘要）真实数据库上的文本转 SQL 需考虑值与业务知识。
- 国内开发实践　[飞致云 SQLBot](https://github.com/dataease/SQLBot/blob/main/README.md)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 828　硬件设备弱网时，怎样避免恢复连接后执行过期动作？

**困难 · AI 参考回答**　先区分可持续的目标状态与一次性动作。温控目标可按最新版本同步，开锁等一次性命令要带有效期、设备标识和去重 ID。重连先核对实际状态，丢弃过期或已执行命令。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS 设备影子](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

### 845　车辆剩余电量不足以跑完全程，规划助手怎么调整路线？

**困难 · AI 参考回答**　结合实时能耗和安全余量估算可达范围，把充电站可用性、排队与绕行成本纳入路线并提供备选。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Google Maps 路线](https://developers.google.com/maps/documentation/routes/compute_route_directions)
- 开源实现　[Google Maps 路线参数](https://github.com/googlemaps/google-maps-services-python/blob/master/googlemaps/directions.py)
- 论文与评测　[TravelPlanner](https://arxiv.org/abs/2402.01622)（摘要）复杂旅行规划要同时满足多种约束。
- 国内开发实践　[字节 Eino · Excel Agent 工具执行与纠错](https://www.cloudwego.io/zh/docs/eino/overview/eino_adk_excel_agent/)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 882　生成的 SQL 能执行，如何判断业务含义正确？

**困难 · AI 参考回答**　先把业务定义写成可验收的约束，再造含退款、重复明细、跨日订单的小表手算期望值。比较结果集而非 SQL 文本。若只测正常订单，漏掉退款过滤的语句也可能通过。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)
- 开源实现　[LangChain 数据库工具](https://github.com/langchain-ai/langchain-community/blob/main/libs/community/langchain_community/utilities/sql_database.py)
- 论文与评测　[BIRD](https://arxiv.org/abs/2305.03111)（摘要）真实数据库上的文本转 SQL 需考虑值与业务知识。
- 国内开发实践　[飞致云 SQLBot](https://github.com/dataease/SQLBot/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/startup-agent-development-2928246/)

### 900　NL2SQL 检索出的表结构太长怎么办？

**困难 · AI 参考回答**　先选相关表，再筛列和少量值样例，保留连接路径与指标口径。缺字段时定向补查元数据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)
- 开源实现　[LangChain 数据库工具](https://github.com/langchain-ai/langchain-community/blob/main/libs/community/langchain_community/utilities/sql_database.py)
- 论文与评测　[BIRD](https://arxiv.org/abs/2305.03111)（摘要）真实数据库上的文本转 SQL 需考虑值与业务知识。
- 国内开发实践　[飞致云 SQLBot](https://github.com/dataease/SQLBot/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-company-ai-agent-application-2923282/)

### 988　商品审核什么时候需要 Agent 而非一次多模态分类？

**困难 · AI 参考回答**　若要查类目政策、核对资质和历史记录，可由 Agent 收集证据。单一视觉标签用分类模型更直接。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[POPE](https://arxiv.org/abs/2305.10355)（摘要）用对象存在性问题探测视觉幻觉。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
