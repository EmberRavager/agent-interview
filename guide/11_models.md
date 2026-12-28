# 模型与训练 · 22 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 11 题](#easy) → [中等 · 5 题](#medium) → [困难 · 6 题](#hard)

<a name="easy"></a>

## 简单 · 11 题

### 189　Transformer 为什么使用多头注意力？

**简单 · AI 参考回答**　**多头注意力允许同一个位置同时从不同位置、按不同权重提取信息。**

每个头各自投影 Q、K、V，能在不同子空间对同一位置分配不同注意力，拼接后再投影融合。头数增加不保证质量提高，固定总维度时每个头的维度也会变小。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch MHA](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MultiheadAttention.html)
- 开源实现　[PyTorch 激活函数与 MHA](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/activation.py)
- 论文与评测　[Transformer](https://arxiv.org/abs/1706.03762)（摘要）以注意力构建序列模型，训练并行度与自回归解码要分开看。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[SHEIN · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shein-agent-qiuzhao-2913432/)

### 318　Transformer 的关键结构是什么？

**简单 · AI 参考回答**　**Transformer 的基本单元是注意力层和逐位置前馈网络，配合残差连接与归一化堆叠起来。**

用位置表示标识顺序，以多头注意力混合上下文，逐位置前馈网络变换特征，配合残差和归一化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch MHA](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MultiheadAttention.html)
- 开源实现　[PyTorch 激活函数与 MHA](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/activation.py)
- 论文与评测　[Transformer](https://arxiv.org/abs/1706.03762)（摘要）以注意力构建序列模型，训练并行度与自回归解码要分开看。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

### 469　注意力里的 Q、K、V 各起什么作用？

**简单 · AI 参考回答**　**Q 和 K 决定当前位置从各处读取多少信息，V 提供实际被加权汇总的内容。**

Q 表示当前位置要找什么，K 是各位置用于匹配的表示，V 是要取回的内容。先对 Q 与各 K 的缩放点积加掩码并做 softmax，再用所得权重对 V 加权求和。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch MHA](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MultiheadAttention.html)
- 开源实现　[PyTorch 激活函数与 MHA](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/activation.py)
- 论文与评测　[Transformer](https://arxiv.org/abs/1706.03762)（摘要）以注意力构建序列模型，训练并行度与自回归解码要分开看。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

### 470　点积注意力为什么除以键维度的平方根？

**简单 · AI 参考回答**　**除以键维度的平方根可以稳定点积的尺度，降低 softmax 过早饱和的风险。**

若 Q 和 K 的分量独立、均值为零且方差为一，d 个乘积之和的方差约为 d。除以 √d 后分数尺度更稳定，能缓解 softmax 饱和与梯度过小。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch 缩放点积](https://docs.pytorch.org/docs/2.16/generated/torch.nn.functional.scaled_dot_product_attention.html)
- 开源实现　[PyTorch 激活函数与 MHA](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/activation.py)
- 论文与评测　[Transformer](https://arxiv.org/abs/1706.03762)（摘要）以注意力构建序列模型，训练并行度与自回归解码要分开看。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

### 518　传统 NLP 流程与大模型开发范式有哪些不同？

**简单 · AI 参考回答**　传统方案多为单任务建模，大模型先在通用语料预训练，再通过指令、检索或后训练适配任务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF BERT](https://huggingface.co/docs/transformers/en/model_doc/bert)
- 开源实现　[HF BERT](https://github.com/huggingface/transformers/blob/main/src/transformers/models/bert/modeling_bert.py)
- 论文与评测　[BERT](https://arxiv.org/abs/1810.04805)（摘要）双向预训练表示可迁移到下游任务。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-development-first-round-2927213/)

### 609　为什么自回归训练可以并行，生成却通常逐词推进？

**简单 · AI 参考回答**　训练时已知目标序列，可用因果掩码同时计算各位置损失。生成时下一位置依赖刚选出的词元。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF 生成](https://huggingface.co/docs/transformers/en/main_classes/text_generation)
- 开源实现　[HF Llama](https://github.com/huggingface/transformers/blob/main/src/transformers/models/llama/modeling_llama.py)
- 论文与评测　[Transformer](https://arxiv.org/abs/1706.03762)（摘要）以注意力构建序列模型，训练并行度与自回归解码要分开看。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-first-round-948634862812946432/)

### 635　temperature 与 top-k 怎样改变采样？

**简单 · AI 参考回答**　采样时先看 logits。温度为正时用它作除数，小于 1 使分布更尖锐，大于 1 更平。top-k 屏蔽排名靠后的候选，再从保留项中采样。贪心解码下这些参数可能不起作用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF 生成](https://huggingface.co/docs/transformers/en/main_classes/text_generation)
- 开源实现　[HF 采样](https://github.com/huggingface/transformers/blob/main/src/transformers/generation/logits_process.py)
- 论文与评测　[HF 解码测试](https://github.com/huggingface/transformers/blob/main/tests/generation/test_logits_process.py)（测试选读）检查采样前候选分数变化。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 660　KNN 如何完成分类，K 值有什么影响？

**简单 · AI 参考回答**　用选定距离找最近的 K 个训练样本，按票数或距离加权分类。不同量纲的数值特征通常先标准化。K 太小容易跟随噪声，太大则模糊局部边界，可交叉验证选择。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[sklearn 近邻](https://scikit-learn.org/stable/modules/neighbors.html)
- 开源实现　[sklearn 近邻分类](https://github.com/scikit-learn/scikit-learn/blob/main/sklearn/neighbors/_classification.py)
- 论文与评测　[sklearn 近邻测试](https://github.com/scikit-learn/scikit-learn/blob/main/sklearn/neighbors/tests/test_neighbors.py)（测试选读）对照距离、权重和邻居个数。
- 国内开发实践　[Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-1120-2943094/)

### 681　Attention 的 batch first 与 sequence first 有何区别？

**简单 · AI 参考回答**　在 PyTorch 的 MultiheadAttention 中，batch_first=True 用（批，序列，特征），默认用（序列，批，特征）。批输入的 key_padding_mask 仍为（批，源长度），别跟着转置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch MHA](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MultiheadAttention.html)
- 开源实现　[PyTorch 激活函数与 MHA](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/activation.py)
- 论文与评测　[Transformer](https://arxiv.org/abs/1706.03762)（摘要）以注意力构建序列模型，训练并行度与自回归解码要分开看。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 683　BERT 的掩码语言建模怎样训练？

**简单 · AI 参考回答**　原始 BERT 随机选约 15% 的位置作预测目标。在选中的位置中，约 80% 换成掩码，10% 换成随机词元，10% 保持不变。用双向上下文预测原词元，只在选中位置计算 MLM 损失。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF BERT](https://huggingface.co/docs/transformers/en/model_doc/bert)
- 开源实现　[HF BERT](https://github.com/huggingface/transformers/blob/main/src/transformers/models/bert/modeling_bert.py)
- 论文与评测　[BERT](https://arxiv.org/abs/1810.04805)（摘要）双向预训练表示可迁移到下游任务。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 863　二分类为什么常用带 logits 的交叉熵？

**简单 · AI 参考回答**　它对应伯努利负对数似然，把 sigmoid 与对数运算合并可减少极端输入的数值问题。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch BCE](https://docs.pytorch.org/docs/2.16/generated/torch.nn.BCEWithLogitsLoss.html)
- 开源实现　[PyTorch Loss](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/loss.py)
- 论文与评测　[PyTorch NN 测试](https://github.com/pytorch/pytorch/blob/main/test/test_nn.py)（测试选读）按层对照输入形状和数值输出。
- 国内开发实践　[动手学深度学习 交叉熵](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_linear-networks/softmax-regression.md)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

<a name="medium"></a>

## 中等 · 5 题

### 630　工程上怎样细分模型幻觉？

**中等 · AI 参考回答**　区分外部事实错误、违背给定上下文、虚构工具或执行结果，分别用证据核验、契约和回执约束。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Ragas · 断言支持度](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
- 开源实现　[Ragas · 拆解断言和逐项判定](https://github.com/explodinggradients/ragas/blob/main/src/ragas/metrics/_faithfulness.py)
- 论文与评测　[ALCE · 引用质量评估](https://arxiv.org/html/2305.14627v1)（正文选读）ALCE 分开评估回答正确性与引用质量，单有链接并不保证内容被支持。
- 国内开发实践　[字节 DeerFlow · 会话目标、压缩、任务笔记与决策依据](https://github.com/bytedance/deer-flow/blob/main/docs/guide/context.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

### 679　LoRA 中的低秩具体指什么？

**中等 · AI 参考回答**　把输出维 m、输入维 n 的增量矩阵分解为 m×r 和 r×n 两个矩阵，参数量降为 r(m+n)。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PEFT LoRA](https://huggingface.co/docs/peft/en/developer_guides/lora)
- 开源实现　[PEFT LoRA](https://github.com/huggingface/peft/blob/main/src/peft/tuners/lora/layer.py)
- 论文与评测　[LoRA](https://arxiv.org/abs/2106.09685)（摘要）冻结原权重，训练低秩增量。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 680　LSTM 的门控如何改善长依赖学习？

**中等 · AI 参考回答**　遗忘门筛旧状态，输入门写新信息，输出门控制暴露内容。加法式细胞更新为梯度保留通路。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch LSTM](https://docs.pytorch.org/docs/2.16/generated/torch.nn.LSTM.html)
- 开源实现　[PyTorch LSTM](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/rnn.py)
- 论文与评测　[PyTorch NN 测试](https://github.com/pytorch/pytorch/blob/main/test/test_nn.py)（测试选读）按层对照输入形状和数值输出。
- 国内开发实践　[动手学深度学习 LSTM](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_recurrent-modern/lstm.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 682　多头注意力如何从输入得到输出？

**中等 · AI 参考回答**　投影出 Q、K、V，拆成多个头，计算缩放点积、加掩码并归一化，乘 V 后拼接并做输出投影。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch MHA](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MultiheadAttention.html)
- 开源实现　[PyTorch 激活函数与 MHA](https://github.com/pytorch/pytorch/blob/main/torch/nn/modules/activation.py)
- 论文与评测　[Transformer](https://arxiv.org/abs/1706.03762)（摘要）以注意力构建序列模型，训练并行度与自回归解码要分开看。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 959　SwiGLU 的门控和 ReLU 有什么区别？

**中等 · AI 参考回答**　一支线性投影经 SiLU 后与另一支逐元素相乘，动态调节特征通过量。ReLU 直接把负值截零。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch MHA](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MultiheadAttention.html)
- 开源实现　[HF Llama](https://github.com/huggingface/transformers/blob/main/src/transformers/models/llama/modeling_llama.py)
- 论文与评测　[GLU Variants](https://arxiv.org/abs/2002.05202)（摘要）比较门控前馈层与常见激活。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

<a name="hard"></a>

## 困难 · 6 题

### 456　MoE 模型如何让参数量和单次计算量分离？

**困难 · AI 参考回答**　路由器为每个词元选择少数专家并合并输出，只激活部分参数。要处理负载不均和跨设备通信。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Mixtral](https://huggingface.co/docs/transformers/en/model_doc/mixtral)
- 开源实现　[HF Mixtral](https://github.com/huggingface/transformers/blob/main/src/transformers/models/mixtral/modeling_mixtral.py)
- 论文与评测　[DeepSeek V3](https://arxiv.org/abs/2412.19437)（摘要）报告区分总参数与激活参数并引入多词元预测。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

### 684　多词元预测 MTP 为什么可能加速生成？

**困难 · AI 参考回答**　多词元预测训练时增加后续位置的监督。推理时可用辅助模块提出多个候选，再由主模型并行验证。只训练了 MTP 并不自动加速，还要有对应解码实现和足够的候选接受率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF 生成](https://huggingface.co/docs/transformers/en/main_classes/text_generation)
- 开源实现　[HF Llama](https://github.com/huggingface/transformers/blob/main/src/transformers/models/llama/modeling_llama.py)
- 论文与评测　[DeepSeek V3](https://arxiv.org/abs/2412.19437)（摘要）报告区分总参数与激活参数并引入多词元预测。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 685　统一分类器、分领域模型和 MoE 怎么权衡？

**困难 · AI 参考回答**　统一模型共享数据，专用模型降低领域干扰，MoE 动态选择专家但增加路由和负载均衡成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Mixtral](https://huggingface.co/docs/transformers/en/model_doc/mixtral)
- 开源实现　[HF Mixtral](https://github.com/huggingface/transformers/blob/main/src/transformers/models/mixtral/modeling_mixtral.py)
- 论文与评测　[DeepSeek V3](https://arxiv.org/abs/2412.19437)（摘要）报告区分总参数与激活参数并引入多词元预测。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 862　VAE 的常见训练损失由什么组成？

**困难 · AI 参考回答**　最小化重建损失与近似后验到先验的 KL 散度之和，兼顾还原样本和规整潜在空间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Keras VAE](https://keras.io/examples/generative/vae/)
- 开源实现　[PyTorch VAE](https://github.com/pytorch/examples/blob/main/vae/main.py)
- 论文与评测　[Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114)（摘要）用可重参数化的变分下界训练生成模型。
- 国内开发实践　[苏剑林 Keras VAE](https://github.com/bojone/vae/blob/master/vae_keras.py)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

### 958　RoPE 与 ALiBi 怎样表达相对位置？

**困难 · AI 参考回答**　RoPE 旋转查询和键，让内积体现相对位移。ALiBi 在注意力分数中加入随距离变化的线性偏置。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch MHA](https://docs.pytorch.org/docs/2.16/generated/torch.nn.MultiheadAttention.html)
- 开源实现　[Bloom ALiBi](https://github.com/huggingface/transformers/blob/main/src/transformers/models/bloom/modeling_bloom.py)
- 论文与评测　[RoFormer](https://arxiv.org/abs/2104.09864)（摘要）旋转表示将相对位置纳入注意力。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

### 960　AdamW 为什么把权重衰减从梯度更新中分离？

**困难 · AI 参考回答**　它直接按比例衰减参数，避免自适应二阶矩对不同维度的正则力度产生额外缩放。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PyTorch AdamW](https://docs.pytorch.org/docs/2.16/generated/torch.optim.AdamW.html)
- 开源实现　[PyTorch Adam](https://github.com/pytorch/pytorch/blob/main/torch/optim/adam.py)
- 论文与评测　[AdamW](https://arxiv.org/abs/1711.05101)（摘要）自适应优化器里 L2 惩罚与权重衰减并不等价。
- 国内开发实践　[动手学深度学习 Adam](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_optimization/adam.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)
