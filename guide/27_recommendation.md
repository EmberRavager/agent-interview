# 搜索与推荐系统 · 17 题

[专题目录](README.md) · [面经来源](sources.md)

## 783　为什么给推荐模型同时使用 BCE 和 InfoNCE？

**AI 参考回答**　BCE 监督单个样本的二分类，InfoNCE 拉开正负候选的相对分数。分别移除一项观察校准和排名。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

## 784　推荐模型 MSE 降低，线上排序却变差，怎么查？

**AI 参考回答**　点预测误差下降未必改善相对顺序。按用户比较 AUC、NDCG 和头部错排，检查热门样本是否主导损失。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

## 811　推荐系统为什么需要 RAG，知识从哪来？

**AI 参考回答**　检索最新商品属性、库存和评价，补充参数里缺失的时效信息。按商品 ID 对齐并保留更新时间。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-llm-algorithm-2935185/)

## 846　搜连衣裙时，排序模型应考虑哪些特征？

**AI 参考回答**　结合查询相关性、款式偏好、价格、库存和商品质量，校正位置偏差并限制相似款集中出现。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 847　用户上千条行为序列放不进显存，怎样压缩？

**AI 参考回答**　保留近期行为和高价值事件，远期按兴趣聚类池化，按当前意图检索少量历史明细。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 848　推荐训练正负样本极不平衡怎么办？

**AI 参考回答**　对曝光未点击样本分层采样，配合加权损失或难例训练，按真实线上分布重新校准概率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 849　生成式推荐除了 CTR 和 GMV 还要看什么？

**AI 参考回答**　评估商品有效率、覆盖、多样性、退货和长期留存。按用户随机分组，提前确定主指标与护栏。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 850　查询改写让点击率下降，如何定位问题？

**AI 参考回答**　核对分流与埋点，再按长尾词、品牌词和用户类型分桶，比较原词与改写后的召回及排名变化。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 851　双塔召回里用户塔和商品塔各吃什么特征？

**AI 参考回答**　用户塔编码画像、历史行为和当前需求，商品塔编码属性与文本，两侧投影到同维空间后检索。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 852　随机负采样和批内负采样各有什么缺点？

**AI 参考回答**　随机负例常过于简单，批内复用效率高但受热门项偏差和假负例影响，可混入难例并屏蔽已知正例。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 853　亿级商品怎样设计语义 ID？

**AI 参考回答**　对内容向量做分层量化，用多级码组成 ID。估算码空间和实际碰撞率，必要时补唯一后缀。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 854　如何缓解推荐 Agent 造成的信息茧房？

**AI 参考回答**　保留探索流量，在重排时限制同类集中度，提供兴趣反馈，跟踪跨类发现和长期满意度。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 855　生成商品推荐理由怎样避免千篇一律？

**AI 参考回答**　从真实商品属性中选择当前用户关心的差异点，对近期文案做语义去重，禁止编造体验和优惠。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[昆仑万维 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kunlun-agent-dev-second-round-939624524243390464/)

## 886　用户问夏天穿什么，怎样结合天气和画像做推荐？

**AI 参考回答**　先确认地区和场合，用天气约束面料与款式，再按偏好排序，推荐理由明确说明依据。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 887　商品搜索从理解到文案，哪些环节适合用大模型？

**AI 参考回答**　前端做意图和属性抽取，中间辅助长尾召回或小候选集重排，末端基于真实属性解释结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 888　双塔召回与生成式召回在新品接入上有何取舍？

**AI 参考回答**　双塔可编码新品后更新索引，生成式方案要保证新 ID 能被模型生成并通过有效性约束。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)

## 889　PyTorch 中怎样实现双塔的批内匹配前向计算？

**AI 参考回答**　两塔输出同维向量，分别沿特征维归一化，用用户矩阵乘商品矩阵转置得到批内分数，再按温度缩放。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-agent-development-second-round-938917269118242816/)
