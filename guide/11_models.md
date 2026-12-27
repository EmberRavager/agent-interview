# 模型与训练 · 22 题

[专题目录](README.md) · [面经来源](sources.md)

## 189　Transformer 为什么使用多头注意力？

**AI 参考回答**　不同投影能并行捕捉不同的词间关系，拼接各头输出后再线性融合。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[SHEIN · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shein-agent-qiuzhao-2913432/)

## 318　Transformer 的关键结构是什么？

**AI 参考回答**　用位置表示标识顺序，以多头注意力混合上下文，逐位置前馈网络变换特征，配合残差和归一化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/small-company-agent-first-2949406/)

## 456　MoE 模型如何让参数量和单次计算量分离？

**AI 参考回答**　路由器为每个词元选择少数专家并合并输出，只激活部分参数。要处理负载不均和跨设备通信。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-taotian-ai-agent-interview-2951410/)

## 469　注意力里的 Q、K、V 各起什么作用？

**AI 参考回答**　Q 表达当前查询，K 用来计算匹配权重，V 提供按权重聚合的内容。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 470　点积注意力为什么除以键维度的平方根？

**AI 参考回答**　在分量近似独立且方差固定时，点积方差随维度增长。缩放可减少 softmax 过度饱和。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 518　传统 NLP 流程与大模型开发范式有哪些不同？

**AI 参考回答**　传统方案多为单任务建模，大模型先在通用语料预训练，再通过指令、检索或后训练适配任务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-development-first-round-2927213/)

## 609　为什么自回归训练可以并行，生成却通常逐词推进？

**AI 参考回答**　训练时已知目标序列，可用因果掩码同时计算各位置损失。生成时下一位置依赖刚选出的词元。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-first-round-948634862812946432/)

## 630　工程上怎样细分模型幻觉？

**AI 参考回答**　区分外部事实错误、违背给定上下文、虚构工具或执行结果，分别用证据核验、契约和回执约束。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

## 635　temperature 与 top-k 怎样改变采样？

**AI 参考回答**　温度调节概率分布的尖锐程度，top-k 限制候选数量。两者控制的环节不同。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 660　KNN 如何完成分类，K 值有什么影响？

**AI 参考回答**　对特征归一化后找最近的 K 个样本投票。K 太小容易受噪声影响，过大可能抹掉局部边界。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-1120-2943094/)

## 679　LoRA 中的低秩具体指什么？

**AI 参考回答**　把输出维 m、输入维 n 的增量矩阵分解为 m×r 和 r×n 两个矩阵，参数量降为 r(m+n)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 680　LSTM 的门控如何改善长依赖学习？

**AI 参考回答**　遗忘门筛旧状态，输入门写新信息，输出门控制暴露内容。加法式细胞更新为梯度保留通路。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 681　Attention 的 batch first 与 sequence first 有何区别？

**AI 参考回答**　张量前两维分别按批次与序列或相反顺序排列。按接口统一形状并同步调整掩码维度。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 682　多头注意力如何从输入得到输出？

**AI 参考回答**　投影出 Q、K、V，拆成多个头，计算缩放点积、加掩码并归一化，乘 V 后拼接并做输出投影。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 683　BERT 的掩码语言建模怎样训练？

**AI 参考回答**　选择部分词元做遮盖、替换或保留，用双向上下文预测被选位置的原词元。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 684　多词元预测 MTP 为什么可能加速生成？

**AI 参考回答**　训练辅助头预测后续多个位置，推理时可提出连续候选再并行验收。收益取决于接受率与验证开销。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 685　统一分类器、分领域模型和 MoE 怎么权衡？

**AI 参考回答**　统一模型共享数据，专用模型降低领域干扰，MoE 动态选择专家但增加路由和负载均衡成本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 862　VAE 的常见训练损失由什么组成？

**AI 参考回答**　最小化重建损失与近似后验到先验的 KL 散度之和，兼顾还原样本和规整潜在空间。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 863　二分类为什么常用带 logits 的交叉熵？

**AI 参考回答**　它对应伯努利负对数似然，把 sigmoid 与对数运算合并可减少极端输入的数值问题。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 958　RoPE 与 ALiBi 怎样表达相对位置？

**AI 参考回答**　RoPE 旋转查询和键，让内积体现相对位移。ALiBi 在注意力分数中加入随距离变化的线性偏置。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

## 959　SwiGLU 的门控和 ReLU 有什么区别？

**AI 参考回答**　一支线性投影经 SiLU 后与另一支逐元素相乘，动态调节特征通过量。ReLU 直接把负值截零。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

## 960　AdamW 为什么把权重衰减从梯度更新中分离？

**AI 参考回答**　它直接按比例衰减参数，避免自适应二阶矩对不同维度的正则力度产生额外缩放。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)
