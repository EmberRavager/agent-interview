# 模型与训练 · 14 题

[专题目录](README.md) · [面经来源](sources.md)

## 189　Transformer 为什么使用多头注意力？

**AI 参考回答**　不同投影能并行捕捉不同的词间关系，拼接各头输出后再线性融合。

[SHEIN · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shein-agent-qiuzhao-2913432/)

## 190　BLIP-2 如何连接视觉编码器和语言模型？

**AI 参考回答**　用可训练的 Q-Former 从冻结的视觉特征提取少量查询表示，再投影到语言模型输入空间。

[SHEIN · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shein-agent-qiuzhao-2913432/)

## 220　Few-shot 怎样减少输出格式波动？

**AI 参考回答**　给出覆盖典型和边界输入的同格式示例，明确空值与异常表示，最后用解析器校验。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 221　怎样用反例提高 Prompt 鲁棒性？

**AI 参考回答**　并列易混淆的错误和正确行为，解释判定边界，再用未见过的变体测试误判率。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 318　Transformer 的关键结构是什么？

**AI 参考回答**　用位置表示标识顺序，以多头注意力混合上下文，逐位置前馈网络变换特征，配合残差和归一化。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 319　LoRA 怎样减少微调参数？

**AI 参考回答**　冻结原权重，用两个低秩矩阵的乘积表示权重增量，只训练小矩阵。秩越大可表达空间越大。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 320　GRPO 的组内相对优势如何得到？

**AI 参考回答**　同一输入采样多条回答，用组内奖励差异估计优势并限制策略更新，不必另训独立价值模型。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 446　KV Cache 加速了推理的哪一步？

**AI 参考回答**　缓存已有词元各层的键和值，自回归解码时复用历史计算。代价是缓存显存随序列增长。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 456　MoE 模型如何让参数量和单次计算量分离？

**AI 参考回答**　路由器为每个词元选择少数专家并合并输出，只激活部分参数。要处理负载不均和跨设备通信。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 457　LoRA 与后训练有什么关系？

**AI 参考回答**　后训练指预训练后的能力或偏好优化阶段，LoRA 是减少可训练参数的方法，可用于多个训练阶段。

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 467　从基线到模型微调交付有哪些关键步骤？

**AI 参考回答**　先做基线与误差分析，清洗数据并隔离测试集，选择训练方法，评测目标能力与通用能力回退，再灰度。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 468　SFT、DPO 和强化学习的优化目标有何区别？

**AI 参考回答**　SFT 拟合示范词元，DPO 用偏好对调整相对概率，强化学习优化策略的预期奖励。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 469　注意力里的 Q、K、V 各起什么作用？

**AI 参考回答**　Q 表达当前查询，K 用来计算匹配权重，V 提供按权重聚合的内容。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 470　点积注意力为什么除以键维度的平方根？

**AI 参考回答**　在分量近似独立且方差固定时，点积方差随维度增长。缩放可减少 softmax 过度饱和。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)
