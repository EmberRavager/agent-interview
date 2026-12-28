# 微调与强化学习 · 38 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 8 题](#easy) → [中等 · 10 题](#medium) → [困难 · 20 题](#hard)

<a name="easy"></a>

## 简单 · 8 题

### 319　LoRA 怎样减少微调参数？

**简单 · AI 参考回答**　**LoRA 只训练权重增量的低秩分解，让可训练参数量从矩阵两边维度的乘积降为两者之和乘以秩。**

冻结原权重，用两个低秩矩阵的乘积表示权重增量，只训练小矩阵。秩越大可表达空间越大。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PEFT LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)
- 开源实现　[PEFT LoRA](https://github.com/huggingface/peft/blob/main/src/peft/tuners/lora/layer.py)
- 论文与评测　[LoRA](https://arxiv.org/abs/2106.09685)（摘要）冻结原权重，训练低秩增量。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

### 457　LoRA 与后训练有什么关系？

**简单 · AI 参考回答**　**后训练描述训练发生的阶段，LoRA 描述更新参数的方法，二者可以组合。**

后训练指预训练后的能力或偏好优化阶段，LoRA 是减少可训练参数的方法，可用于多个训练阶段。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PEFT LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)
- 开源实现　[PEFT LoRA](https://github.com/huggingface/peft/blob/main/src/peft/tuners/lora/layer.py)
- 论文与评测　[LoRA](https://arxiv.org/abs/2106.09685)（摘要）冻结原权重，训练低秩增量。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 468　SFT、DPO 和强化学习的优化目标有何区别？

**简单 · AI 参考回答**　**SFT 学习示范答案，DPO 提高偏好答案相对被拒答案的优势，强化学习优化策略的期望回报。**

SFT 拟合示范词元，DPO 用偏好对调整相对概率，强化学习优化策略的预期奖励。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL DPO](https://huggingface.co/docs/trl/en/dpo_trainer)
- 开源实现　[TRL DPO](https://github.com/huggingface/trl/blob/main/trl/trainer/dpo_trainer.py)
- 论文与评测　[DPO](https://arxiv.org/abs/2305.18290)（摘要）以偏好对构造分类式优化目标。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

### 686　LoRA 微调用的数据通常长什么样？

**简单 · AI 参考回答**　取决于训练目标。指令微调常记录输入、上下文与目标回复，训练时明确监督哪些词元。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[InstructGPT](https://arxiv.org/abs/2203.02155)（摘要）示范数据与偏好信号对应不同训练阶段。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 687　怎样分别检查单条训练数据和整体数据集质量？

**简单 · AI 参考回答**　单条查正确性、完整性和格式，整体查分布、重复、困难样本及训练测试交叉污染。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[InstructGPT](https://arxiv.org/abs/2203.02155)（摘要）示范数据与偏好信号对应不同训练阶段。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 688　DPO 所需偏好对从哪里来？

**简单 · AI 参考回答**　同一提示采样多个候选，由标注者或可信规则选出优劣，保存选择标准并复核争议对。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL DPO](https://huggingface.co/docs/trl/en/dpo_trainer)
- 开源实现　[TRL DPO](https://github.com/huggingface/trl/blob/main/trl/trainer/dpo_trainer.py)
- 论文与评测　[DPO](https://arxiv.org/abs/2305.18290)（摘要）以偏好对构造分类式优化目标。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 691　怎样从预训练切换到 SFT？

**简单 · AI 参考回答**　加载基础权重，对齐对话模板与分词，准备高质量指令样本，设监督掩码并跟踪任务和通用能力变化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[InstructGPT](https://arxiv.org/abs/2203.02155)（摘要）示范数据与偏好信号对应不同训练阶段。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 692　电商领域预训练语料怎样构造？

**简单 · AI 参考回答**　使用有权处理的商品描述和领域文本，清除广告噪声与重复模板，按类目均衡并隔离评测数据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[领域自适应预训练](https://arxiv.org/abs/2004.10964)（摘要）继续预训练的收益需要分域评估。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

<a name="medium"></a>

## 中等 · 10 题

### 320　GRPO 的组内相对优势如何得到？

**中等 · AI 参考回答**　同一提示采样一组回复，常见做法是各自奖励减组均值，再除以组内标准差加小量。全组同分时没有相对信号。实现可关闭标准差缩放，比较结果时要核对配置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[TRL GRPO](https://github.com/huggingface/trl/blob/main/trl/trainer/grpo_trainer.py)
- 论文与评测　[DeepSeekMath](https://arxiv.org/abs/2402.03300)（摘要）提出组相对策略优化。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

### 467　从基线到模型微调交付有哪些关键步骤？

**中等 · AI 参考回答**　先做基线与误差分析，清洗数据并隔离测试集，选择训练方法，评测目标能力与通用能力回退，再灰度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[InstructGPT](https://arxiv.org/abs/2203.02155)（摘要）示范数据与偏好信号对应不同训练阶段。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

### 689　拒绝采样和从外部教师模型蒸馏怎样选？

**中等 · AI 参考回答**　拒绝采样从候选中筛出合格答案，候选可来自自己或教师。蒸馏让学生学习教师输出，适合补能力缺口。两者能组合，例如先筛高质量教师轨迹，再做监督微调。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[DeepSeek V3](https://arxiv.org/abs/2412.19437)（摘要）报告区分总参数与激活参数并引入多词元预测。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 727　怎样区分微调学到了事实还是只学会输出格式？

**中等 · AI 参考回答**　用同一事实的陌生问法和相同格式的未训练事实做交叉测试，分别统计内容正确率和格式合规率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[RAG 与无监督微调的知识更新对照](https://arxiv.org/html/2312.05934v1)（正文选读）研究比较的是无监督微调和 RAG，结论不能直接外推到所有后训练方法。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

### 728　更新知识的训练尚未完成，线上如何回答新事实？

**中等 · AI 参考回答**　新版本先写外部知识库，按生效时间覆盖旧结论，训练后回归冲突样本再切流。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[RAGFlow · 异构文档、切片审阅和引用快照](https://github.com/infiniflow/ragflow/blob/main/README_zh.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

### 767　图像级、区域级和 token 级监督各解决什么问题？

**中等 · AI 参考回答**　整图标签教场景，区域标注教定位，词元监督教精确转写。按任务组合能减少只猜类别不读细节的问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

### 791　训练损失上升而验证损失下降，能断定学习率太高吗？

**中等 · AI 参考回答**　单次波动不足以判断。对齐评估模式和数据分布，检查梯度与多步趋势，再用较小学习率对照。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[PyTorch Adam](https://github.com/pytorch/pytorch/blob/main/torch/optim/adam.py)
- 论文与评测　[AdamW](https://arxiv.org/abs/1711.05101)（摘要）自适应优化器里 L2 惩罚与权重衰减并不等价。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

### 806　智能问答微调怎么选基座大小和版本？

**中等 · AI 参考回答**　先按授权、显存与延迟筛选，再用相同样本小规模试训，比较目标任务收益和通用能力退化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[InstructGPT](https://arxiv.org/abs/2203.02155)（摘要）示范数据与偏好信号对应不同训练阶段。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 810　SFT 和偏好优化的批量大小怎样影响训练？

**中等 · AI 参考回答**　先区分每卡微批量和累积后的有效批量。微批量影响峰值显存，有效批量变大会降低梯度噪声，固定数据量下更新次数也会变少。偏好训练还要按成对序列的实际长度估算预算。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[InstructGPT](https://arxiv.org/abs/2203.02155)（摘要）示范数据与偏好信号对应不同训练阶段。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

### 859　LoRA 微调后怎样提高批量输出的一致性？

**中等 · AI 参考回答**　统一训练样例格式和推理模板，锁定适配器版本与解码参数，用重复采样检查字段和语义波动。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PEFT LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)
- 开源实现　[PEFT LoRA](https://github.com/huggingface/peft/blob/main/src/peft/tuners/lora/layer.py)
- 论文与评测　[LoRA](https://arxiv.org/abs/2106.09685)（摘要）冻结原权重，训练低秩增量。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

<a name="hard"></a>

## 困难 · 20 题

### 525　只有最终奖励时，怎样组合序列级和局部反馈？

**困难 · AI 参考回答**　只有终局分时，把回报分配给生成动作，单靠它无法判断具体哪步做对了。能验证工具回执或中间状态时，再加局部奖励，并检查局部分上涨是否伴随终局成功率下降。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[过程监督](https://arxiv.org/abs/2305.20050)（摘要）对照逐步监督与只给最终反馈。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-dev-first-round-2951748/)

### 690　GRPO 中当前策略与旧策略如何配合？

**困难 · AI 参考回答**　旧策略负责采样，更新时用当前策略与采样策略对同一动作的概率比加权优势，再裁剪。旧策略用于衡量本次更新幅度，另设的参考模型通常用于约束长期漂移。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[TRL GRPO](https://github.com/huggingface/trl/blob/main/trl/trainer/grpo_trainer.py)
- 论文与评测　[DeepSeekMath](https://arxiv.org/abs/2402.03300)（摘要）提出组相对策略优化。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 693　DAPO 与常见 GRPO 实践有哪些差别？

**困难 · AI 参考回答**　DAPO 相对常见 GRPO 配置放宽高侧裁剪，动态补采有奖励差异的组，按有效词元聚合损失，并对超长回答做奖励塑形。对照时要固定采样总预算。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[TRL GRPO](https://github.com/huggingface/trl/blob/main/trl/trainer/grpo_trainer.py)
- 论文与评测　[DAPO](https://arxiv.org/abs/2503.14476)（摘要）长推理训练中要同时检查采样、奖励与策略更新。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 694　DAPO 放宽高侧裁剪后如何监控训练失稳？

**困难 · AI 参考回答**　跟踪策略熵、裁剪比例、输出长度和验证奖励，必要时降低学习率、收紧更新并回退检查点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[TRL GRPO](https://github.com/huggingface/trl/blob/main/trl/trainer/grpo_trainer.py)
- 论文与评测　[DAPO](https://arxiv.org/abs/2503.14476)（摘要）长推理训练中要同时检查采样、奖励与策略更新。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 695　奖励函数如何避免单一分数主导训练？

**困难 · AI 参考回答**　分开验证正确性、格式和约束，校准量级后组合，检查分项分布和高奖励却不可用的案例。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[TRL GRPO](https://github.com/huggingface/trl/blob/main/trl/trainer/grpo_trainer.py)
- 论文与评测　[DAPO](https://arxiv.org/abs/2503.14476)（摘要）长推理训练中要同时检查采样、奖励与策略更新。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 729　微调时混入多少通用数据才合理？

**困难 · AI 参考回答**　固定训练预算扫描多个比例，比较领域收益与通用能力回退，在可接受退化范围内选点。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL SFT](https://huggingface.co/docs/trl/en/sft_trainer)
- 开源实现　[TRL SFT](https://github.com/huggingface/trl/blob/main/trl/trainer/sft_trainer.py)
- 论文与评测　[领域自适应预训练](https://arxiv.org/abs/2004.10964)（摘要）继续预训练的收益需要分域评估。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

### 799　多模态强化学习怎样避免模型钻奖励规则的空子？

**困难 · AI 参考回答**　将格式分与真实定位、内容正确性分开，加入遮挡和错配图像做对照，用独立样本审计高分输出。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[TRL GRPO](https://github.com/huggingface/trl/blob/main/trl/trainer/grpo_trainer.py)
- 论文与评测　[POPE](https://arxiv.org/abs/2305.10355)（摘要）用对象存在性问题探测视觉幻觉。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

### 807　verl 里多轮 Agent Loop 如何衔接强化学习？

**困难 · AI 参考回答**　循环生成回复并执行工具，记录 token、观测和响应掩码。结束后计算奖励，策略损失只覆盖模型生成部分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[verl Agent Loop](https://verl.readthedocs.io/en/latest/advance/agent_loop.html)
- 开源实现　[verl 轨迹采集](https://github.com/verl-project/verl/blob/main/verl/experimental/agent_loop/agent_loop.py)
- 论文与评测　[DeepSeekMath](https://arxiv.org/abs/2402.03300)（摘要）提出组相对策略优化。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 808　出行业务怎样取舍 on-policy 与 off-policy？

**困难 · AI 参考回答**　前者用当前策略采样，后者可复用旧日志。先评估历史数据覆盖和偏差，高风险探索放在仿真环境。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI PPO](https://spinningup.openai.com/en/latest/algorithms/ppo.html)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[IMPALA](https://arxiv.org/abs/1802.01561)（摘要）用 V-trace 处理采样和学习策略偏离。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-agent-938917676909334528/)

### 939　GSPO 相比按 token 裁剪的 GRPO，策略更新有什么变化？

**困难 · AI 参考回答**　GSPO 将回答中各生成词元的新旧对数概率差取平均，再取指数得到整段共享的比率，并在序列级裁剪。这样同一回答中的词元共用更新权重，和逐词元分别裁剪的行为不同。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[GSPO](https://arxiv.org/abs/2507.18071)（摘要）按序列构造重要性比和裁剪。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-llm-algorithm-first-second-round-2914986/)

### 961　PPO 和 GRPO 在语言模型对齐中如何使用 KL 惩罚？

**困难 · AI 参考回答**　常见 PPO 实现把相对参考策略的 KL 惩罚并入逐步奖励，原始 GRPO 在目标里显式扣除 KL 项。部分训练器允许系数为零，不能只凭算法名判断是否启用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[TRL GRPO](https://github.com/huggingface/trl/blob/main/trl/trainer/grpo_trainer.py)
- 论文与评测　[DeepSeekMath](https://arxiv.org/abs/2402.03300)（摘要）提出组相对策略优化。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

### 969　Agentic RL 的信用分配为什么比单轮回答更难？

**困难 · AI 参考回答**　最终奖励跨越多次决策和环境反馈，早期动作的贡献难分离。可加入可验证的阶段信号并屏蔽环境文本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[verl Agent Loop](https://verl.readthedocs.io/en/latest/advance/agent_loop.html)
- 开源实现　[verl 轨迹采集](https://github.com/verl-project/verl/blob/main/verl/experimental/agent_loop/agent_loop.py)
- 论文与评测　[DeepSeekMath](https://arxiv.org/abs/2402.03300)（摘要）提出组相对策略优化。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

### 970　长时序 Agent 强化学习为何容易失稳？

**困难 · AI 参考回答**　长轨迹累积策略偏差，稀疏奖励使估计方差变大。先训练短任务，再逐步增加步数并监测策略漂移。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI PPO](https://spinningup.openai.com/en/latest/algorithms/ppo.html)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[PPO](https://arxiv.org/abs/1707.06347)（摘要）用替代目标进行多轮小批量更新。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

### 971　PPO 的 Clip 和 KL 约束等价吗？

**困难 · AI 参考回答**　Clip 限制样本概率比继续带来的收益，KL 衡量分布偏离。局部裁剪无法保证整体 KL 低于阈值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI PPO](https://spinningup.openai.com/en/latest/algorithms/ppo.html)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[PPO](https://arxiv.org/abs/1707.06347)（摘要）用替代目标进行多轮小批量更新。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

### 972　GAE 中 γ 和 λ 如何影响优势估计？

**困难 · AI 参考回答**　γ 决定未来奖励的折扣，λ 决定多步 TD 残差如何衰减，权重为 (γλ) 的步数次幂。λ 为零只看单步，接近一时更依赖长程回报。截断轨迹还要处理末端价值估计。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI PPO](https://spinningup.openai.com/en/latest/algorithms/ppo.html)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[GAE](https://arxiv.org/abs/1506.02438)（摘要）优势估计需平衡偏差和方差。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

### 973　离策略学习如何用重要性采样纠正分布差异？

**困难 · AI 参考回答**　用目标策略与行为策略对采样动作的概率比加权，前提是行为策略覆盖目标策略可能选择的动作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI PPO](https://spinningup.openai.com/en/latest/algorithms/ppo.html)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[IMPALA](https://arxiv.org/abs/1802.01561)（摘要）用 V-trace 处理采样和学习策略偏离。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

### 974　重要性权重方差过大，如何稳定训练？

**困难 · AI 参考回答**　裁剪极端比值、缩短策略滞后或做归一化，监测有效样本量，并注意裁剪会引入偏差。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI PPO](https://spinningup.openai.com/en/latest/algorithms/ppo.html)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[IMPALA](https://arxiv.org/abs/1802.01561)（摘要）用 V-trace 处理采样和学习策略偏离。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-application-second-round-931895675812401152/)

### 989　过程奖励模型如何避免把长轨迹误当成好轨迹？

**困难 · AI 参考回答**　标注步骤有效性，构造等长但质量不同、质量相同但长度不同的样本对，按长度分桶验证。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL GRPO](https://huggingface.co/docs/trl/en/grpo_trainer)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[过程监督](https://arxiv.org/abs/2305.20050)（摘要）对照逐步监督与只给最终反馈。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)

### 990　Rollout 使用滞后的模型参数，对在线策略训练有什么影响？

**困难 · AI 参考回答**　采样分布逐渐偏离当前策略，概率比波动并增加估计误差。记录策略版本，限制滞后并刷新过旧样本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI PPO](https://spinningup.openai.com/en/latest/algorithms/ppo.html)
- 开源实现　[verl 损失与优势](https://github.com/verl-project/verl/blob/main/verl/trainer/ppo/core_algos.py)
- 论文与评测　[IMPALA](https://arxiv.org/abs/1802.01561)（摘要）用 V-trace 处理采样和学习策略偏离。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)

### 991　为什么 DPO 训练时偏好与非偏好答案的概率可能同时降低？

**困难 · AI 参考回答**　标准 DPO 优化的是相对参考模型的偏好差距。比如优选和劣选的对数概率分别下降 1 和 3，二者差距仍扩大 2。若关心优选答案本身的概率，要另看其负对数似然。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TRL DPO](https://huggingface.co/docs/trl/en/dpo_trainer)
- 开源实现　[TRL DPO](https://github.com/huggingface/trl/blob/main/trl/trainer/dpo_trainer.py)
- 论文与评测　[DPO](https://arxiv.org/abs/2305.18290)（摘要）以偏好对构造分类式优化目标。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
