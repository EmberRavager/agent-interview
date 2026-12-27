# 微调与强化学习 · 38 题

[专题目录](README.md) · [面经来源](sources.md)

## 319　LoRA 怎样减少微调参数？

**AI 参考回答**　冻结原权重，用两个低秩矩阵的乘积表示权重增量，只训练小矩阵。秩越大可表达空间越大。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 320　GRPO 的组内相对优势如何得到？

**AI 参考回答**　同一输入采样多条回答，用组内奖励差异估计优势并限制策略更新，不必另训独立价值模型。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 457　LoRA 与后训练有什么关系？

**AI 参考回答**　后训练指预训练后的能力或偏好优化阶段，LoRA 是减少可训练参数的方法，可用于多个训练阶段。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 467　从基线到模型微调交付有哪些关键步骤？

**AI 参考回答**　先做基线与误差分析，清洗数据并隔离测试集，选择训练方法，评测目标能力与通用能力回退，再灰度。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 468　SFT、DPO 和强化学习的优化目标有何区别？

**AI 参考回答**　SFT 拟合示范词元，DPO 用偏好对调整相对概率，强化学习优化策略的预期奖励。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 525　只有最终奖励时，怎样组合序列级和局部反馈？

**AI 参考回答**　终态奖励约束整体成功，可靠的步骤信号补充局部信用分配，检查模型是否刷局部分而损害结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

## 686　LoRA 微调用的数据通常长什么样？

**AI 参考回答**　取决于训练目标。指令微调常记录输入、上下文与目标回复，训练时明确监督哪些词元。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 687　怎样分别检查单条训练数据和整体数据集质量？

**AI 参考回答**　单条查正确性、完整性和格式，整体查分布、重复、困难样本及训练测试交叉污染。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 688　DPO 所需偏好对从哪里来？

**AI 参考回答**　同一提示采样多个候选，由标注者或可信规则选出优劣，保存选择标准并复核争议对。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 689　拒绝采样和从外部教师模型蒸馏怎样选？

**AI 参考回答**　前者从自身候选筛出合格结果，依赖生成覆盖率。后者能引入新能力，需考虑授权、成本和教师偏差。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 690　GRPO 中当前策略与旧策略如何配合？

**AI 参考回答**　旧策略采样，更新时用新旧策略的词元概率比加权优势，并通过裁剪限制过大变化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 691　怎样从预训练切换到 SFT？

**AI 参考回答**　加载基础权重，对齐对话模板与分词，准备高质量指令样本，设监督掩码并跟踪任务和通用能力变化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 692　电商领域预训练语料怎样构造？

**AI 参考回答**　使用有权处理的商品描述和领域文本，清除广告噪声与重复模板，按类目均衡并隔离评测数据。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 693　DAPO 与常见 GRPO 实践有哪些差别？

**AI 参考回答**　引入非对称裁剪、动态采样、词元级损失和超长奖励塑形，改善探索及长回答训练。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 694　DAPO 放宽高侧裁剪后如何监控训练失稳？

**AI 参考回答**　跟踪策略熵、裁剪比例、输出长度和验证奖励，必要时降低学习率、收紧更新并回退检查点。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 695　奖励函数如何避免单一分数主导训练？

**AI 参考回答**　分开验证正确性、格式和约束，校准量级后组合，检查分项分布和高奖励却不可用的案例。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 727　怎样区分微调学到了事实还是只学会输出格式？

**AI 参考回答**　用同一事实的陌生问法和相同格式的未训练事实做交叉测试，分别统计内容正确率和格式合规率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

## 728　更新知识的训练尚未完成，线上如何回答新事实？

**AI 参考回答**　新版本先写外部知识库，按生效时间覆盖旧结论，训练后回归冲突样本再切流。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

## 729　微调时混入多少通用数据才合理？

**AI 参考回答**　固定训练预算扫描多个比例，比较领域收益与通用能力回退，在可接受退化范围内选点。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

## 767　图像级、区域级和 token 级监督各解决什么问题？

**AI 参考回答**　整图标签教场景，区域标注教定位，词元监督教精确转写。按任务组合能减少只猜类别不读细节的问题。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

## 791　训练损失上升而验证损失下降，能断定学习率太高吗？

**AI 参考回答**　单次波动不足以判断。对齐评估模式和数据分布，检查梯度与多步趋势，再用较小学习率对照。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

## 799　多模态强化学习怎样避免模型钻奖励规则的空子？

**AI 参考回答**　将格式分与真实定位、内容正确性分开，加入遮挡和错配图像做对照，用独立样本审计高分输出。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

## 806　智能问答微调怎么选基座大小和版本？

**AI 参考回答**　先按授权、显存与延迟筛选，再用相同样本小规模试训，比较目标任务收益和通用能力退化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 807　verl 里多轮 Agent Loop 如何衔接强化学习？

**AI 参考回答**　循环生成回复并执行工具，记录 token、观测和响应掩码。结束后计算奖励，策略损失只覆盖模型生成部分。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 808　出行业务怎样取舍 on-policy 与 off-policy？

**AI 参考回答**　前者用当前策略采样，后者可复用旧日志。先评估历史数据覆盖和偏差，高风险探索放在仿真环境。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

## 810　SFT 和偏好优化的批量大小怎样影响训练？

**AI 参考回答**　小批量梯度噪声大，大批量占用更多显存且固定样本数下更新次数减少。联调学习率并监控验证指标。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

## 859　LoRA 微调后怎样提高批量输出的一致性？

**AI 参考回答**　统一训练样例格式和推理模板，锁定适配器版本与解码参数，用重复采样检查字段和语义波动。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 939　GSPO 相比按 token 裁剪的 GRPO，策略更新有什么变化？

**AI 参考回答**　对整条回复的概率比做长度归一化，再按序列裁剪，减少个别 token 极端比值对更新的干扰。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-llm-algorithm-first-second-round-2914986/)

## 961　PPO 和 GRPO 在语言模型对齐中如何使用 KL 惩罚？

**AI 参考回答**　常见 PPO 实现把参考模型偏离量计入奖励，原始 GRPO 在目标中显式加入 KL 项，具体以实现为准。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

## 969　Agentic RL 的信用分配为什么比单轮回答更难？

**AI 参考回答**　最终奖励跨越多次决策和环境反馈，早期动作的贡献难分离。可加入可验证的阶段信号并屏蔽环境文本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

## 970　长时序 Agent 强化学习为何容易失稳？

**AI 参考回答**　长轨迹累积策略偏差，稀疏奖励使估计方差变大。先训练短任务，再逐步增加步数并监测策略漂移。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

## 971　PPO 的 Clip 和 KL 约束等价吗？

**AI 参考回答**　Clip 限制样本概率比继续带来的收益，KL 衡量分布偏离。局部裁剪无法保证整体 KL 低于阈值。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

## 972　GAE 中 γ 和 λ 如何影响优势估计？

**AI 参考回答**　γ 折扣未来回报，λ 控制多步残差权重。λ 为零用单步残差，为一时接近完整回报减价值基线。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

## 973　离策略学习如何用重要性采样纠正分布差异？

**AI 参考回答**　用目标策略与行为策略对采样动作的概率比加权，前提是行为策略覆盖目标策略可能选择的动作。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

## 974　重要性权重方差过大，如何稳定训练？

**AI 参考回答**　裁剪极端比值、缩短策略滞后或做归一化，监测有效样本量，并注意裁剪会引入偏差。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

## 989　过程奖励模型如何避免把长轨迹误当成好轨迹？

**AI 参考回答**　标注步骤有效性，构造等长但质量不同、质量相同但长度不同的样本对，按长度分桶验证。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)

## 990　Rollout 使用滞后的模型参数，对在线策略训练有什么影响？

**AI 参考回答**　采样分布逐渐偏离当前策略，概率比波动并增加估计误差。记录策略版本，限制滞后并刷新过旧样本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)

## 991　为什么 DPO 训练时偏好与非偏好答案的概率可能同时降低？

**AI 参考回答**　目标约束相对参考模型的对数概率差。只要非偏好答案下降更快，偏好差距仍可能扩大。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
