# 搜索与推荐系统 · 17 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 5 题](#easy) → [中等 · 3 题](#medium) → [困难 · 9 题](#hard)

<a name="easy"></a>

## 简单 · 5 题

### 811　推荐系统为什么需要 RAG，知识从哪来？

**简单 · AI 参考回答**　检索最新商品属性、库存和评价，补充参数里缺失的时效信息。按商品 ID 对齐并保留更新时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-llm-algorithm-2935185/)

### 846　搜连衣裙时，排序模型应考虑哪些特征？

**简单 · AI 参考回答**　结合查询相关性、款式偏好、价格、库存和商品质量，校正位置偏差并限制相似款集中出现。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 排序](https://www.tensorflow.org/recommenders/examples/basic_ranking)
- 开源实现　[TFRS Ranking](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/ranking.py)
- 论文与评测　[SASRec](https://arxiv.org/abs/1808.09781)（摘要）用自注意力建模行为序列。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 851　双塔召回里用户塔和商品塔各吃什么特征？

**简单 · AI 参考回答**　用户塔编码画像、历史行为和当前需求，商品塔编码属性与文本，两侧投影到同维空间后检索。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[TFRS Retrieval](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/retrieval.py)
- 论文与评测　[DPR · 稠密段落召回](https://arxiv.org/html/2004.04906v1)（正文选读）论文分别编码问题和段落，通过向量点积衡量相关性。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 855　生成商品推荐理由怎样避免千篇一律？

**简单 · AI 参考回答**　从真实商品属性中选择当前用户关心的差异点，对近期文案做语义去重，禁止编造体验和优惠。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 886　用户问夏天穿什么，怎样结合天气和画像做推荐？

**简单 · AI 参考回答**　先确认地区和场合，用天气约束面料与款式，再按偏好排序，推荐理由明确说明依据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LlamaIndex · 入库管线和文档管理](https://docs.llamaindex.ai/en/stable/module_guides/loading/ingestion_pipeline/)
- 开源实现　[Qwen-Agent · Assistant 注入检索内容](https://github.com/QwenLM/Qwen-Agent/blob/main/qwen_agent/agents/assistant.py)
- 论文与评测　[FreshQA · 时效性与错误前提](https://arxiv.org/html/2310.03214v1)（正文选读）FreshQA 使用随时间变化的事实和错误前提，提示评测需要考虑知识时效。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

<a name="medium"></a>

## 中等 · 3 题

### 852　随机负采样和批内负采样各有什么缺点？

**中等 · AI 参考回答**　随机负例常过于简单，批内复用效率高但受热门项偏差和假负例影响，可混入难例并屏蔽已知正例。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[TFRS Retrieval](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/retrieval.py)
- 论文与评测　[DPR · 稠密段落召回](https://arxiv.org/html/2004.04906v1)（正文选读）论文分别编码问题和段落，通过向量点积衡量相关性。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 887　商品搜索从理解到文案，哪些环节适合用大模型？

**中等 · AI 参考回答**　前端做意图和属性抽取，中间辅助长尾召回或小候选集重排，末端基于真实属性解释结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Sentence Transformers · 先召回再交叉编码](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- 开源实现　[Sentence Transformers · 排名指标计算](https://github.com/huggingface/sentence-transformers/blob/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py)
- 论文与评测　[BEIR · 跨领域检索与计算代价](https://arxiv.org/html/2104.08663v1)（正文选读）跨领域测试中，重排方法在多个数据集表现强，但并未在每个数据集都获胜。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

### 889　PyTorch 中怎样实现双塔的批内匹配前向计算？

**中等 · AI 参考回答**　两塔分别得到 B×D 张量，按行归一化后计算 U @ V.T / 温度，得到 B×B 分数。若每行正样本都在对角线上，用 arange(B) 作交叉熵标签。同款重复出现时要屏蔽假负例。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[TFRS Retrieval](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/retrieval.py)
- 论文与评测　[CPC](https://arxiv.org/abs/1807.03748)（摘要）通过对比预测学习表征。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

<a name="hard"></a>

## 困难 · 9 题

### 783　为什么给推荐模型同时使用 BCE 和 InfoNCE？

**困难 · AI 参考回答**　BCE 监督单个样本的二分类，InfoNCE 拉开正负候选的相对分数。分别移除一项观察校准和排名。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[TFRS Retrieval](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/retrieval.py)
- 论文与评测　[CPC](https://arxiv.org/abs/1807.03748)（摘要）通过对比预测学习表征。
- 国内开发实践　[DeepCTR-Torch](https://github.com/shenweichen/DeepCTR-Torch/blob/master/README.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

### 784　推荐模型 MSE 降低，线上排序却变差，怎么查？

**困难 · AI 参考回答**　点预测误差下降未必改善相对顺序。按用户比较 AUC、NDCG 和头部错排，检查热门样本是否主导损失。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 排序](https://www.tensorflow.org/recommenders/examples/basic_ranking)
- 开源实现　[TFRS Ranking](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/ranking.py)
- 论文与评测　[SASRec](https://arxiv.org/abs/1808.09781)（摘要）用自注意力建模行为序列。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

### 847　用户上千条行为序列放不进显存，怎样压缩？

**困难 · AI 参考回答**　保留近期行为和高价值事件，远期按兴趣聚类池化，按当前意图检索少量历史明细。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[RecBole SASRec](https://github.com/RUCAIBox/RecBole/blob/master/recbole/model/sequential_recommender/sasrec.py)
- 论文与评测　[SASRec](https://arxiv.org/abs/1808.09781)（摘要）用自注意力建模行为序列。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 848　推荐训练正负样本极不平衡怎么办？

**困难 · AI 参考回答**　对曝光未点击样本分层采样，配合加权损失或难例训练，按真实线上分布重新校准概率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 排序](https://www.tensorflow.org/recommenders/examples/basic_ranking)
- 开源实现　[DeepCTR 监督损失](https://github.com/shenweichen/DeepCTR-Torch/blob/master/deepctr_torch/models/basemodel.py)
- 论文与评测　[SASRec](https://arxiv.org/abs/1808.09781)（摘要）用自注意力建模行为序列。
- 国内开发实践　[DeepCTR-Torch](https://github.com/shenweichen/DeepCTR-Torch/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 849　生成式推荐除了 CTR 和 GMV 还要看什么？

**困难 · AI 参考回答**　评估商品有效率、覆盖、多样性、退货和长期留存。按用户随机分组，提前确定主指标与护栏。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[TFRS Retrieval](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/retrieval.py)
- 论文与评测　[TIGER](https://arxiv.org/abs/2305.05065)（摘要）将商品编码成离散标识并生成候选。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 850　查询改写让点击率下降，如何定位问题？

**困难 · AI 参考回答**　核对分流与埋点，再按长尾词、品牌词和用户类型分桶，比较原词与改写后的召回及排名变化。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain · 两步、智能体与混合检索](https://docs.langchain.com/oss/python/langchain/retrieval)
- 开源实现　[Sentence Transformers · 排名指标计算](https://github.com/huggingface/sentence-transformers/blob/main/sentence_transformers/sentence_transformer/evaluation/information_retrieval.py)
- 论文与评测　[Rewrite-Retrieve-Read · 查询改写](https://arxiv.org/html/2305.14283v1)（正文选读）研究把改写作为可单独优化的组件，需要结合下游问答验证。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 853　亿级商品怎样设计语义 ID？

**困难 · AI 参考回答**　先对商品内容做嵌入，再逐级量化上一级的残差，把各级码字编号组成语义 ID。相似商品可共享前缀。检查碰撞，必要时加区分后缀，码本升级时维护版本映射。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[TFRS Retrieval](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/retrieval.py)
- 论文与评测　[TIGER](https://arxiv.org/abs/2305.05065)（摘要）将商品编码成离散标识并生成候选。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 854　如何缓解推荐 Agent 造成的信息茧房？

**困难 · AI 参考回答**　保留探索流量，在重排时限制同类集中度，提供兴趣反馈，跟踪跨类发现和长期满意度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[RecBole SASRec](https://github.com/RUCAIBox/RecBole/blob/master/recbole/model/sequential_recommender/sasrec.py)
- 论文与评测　[SASRec](https://arxiv.org/abs/1808.09781)（摘要）用自注意力建模行为序列。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

### 888　双塔召回与生成式召回在新品接入上有何取舍？

**困难 · AI 参考回答**　双塔可编码新品后更新索引，生成式方案要保证新 ID 能被模型生成并通过有效性约束。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TensorFlow 双塔](https://www.tensorflow.org/recommenders/examples/basic_retrieval)
- 开源实现　[TFRS Retrieval](https://github.com/tensorflow/recommenders/blob/main/tensorflow_recommenders/tasks/retrieval.py)
- 论文与评测　[TIGER](https://arxiv.org/abs/2305.05065)（摘要）将商品编码成离散标识并生成候选。
- 国内开发实践　[人大 RecBole](https://github.com/RUCAIBox/RecBole/blob/master/README.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)
