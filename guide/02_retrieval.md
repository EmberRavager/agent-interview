# RAG 与检索

[专题目录](README.md) · [面经来源](sources.md)

## 011　为什么同时保留 BM25 和向量检索？

**AI 参考回答**　BM25 适合型号、术语等精确匹配，向量检索擅长同义表达。用两路候选的互补命中量检验是否值得同时保留。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 012　两路召回用 RRF 融合，为什么不直接把分数相加？

**AI 参考回答**　可以用 RRF，把同一文档在各列表的名次换成 1/(常数+名次) 后累加。它不依赖原始分数，但会丢失分差信息。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 013　粗排后为什么还要用 Cross-Encoder？

**AI 参考回答**　向量检索适合从大库快速找候选。交叉编码器让问题和段落的词元直接交互，更容易识别限定条件，但逐对计算更贵。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 014　预训练重排模型的目标与业务不一致，如何验证效果？

**AI 参考回答**　用业务查询标注相关段落，比较重排前后的 nDCG 和最终回答正确率。单看通用榜单无法说明领域效果。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 015　Markdown、TXT 和 PDF 的切块策略有什么差别？

**AI 参考回答**　Markdown 优先保留标题层级，TXT 按段落和句子分组，PDF 先恢复阅读顺序与表格，附页码用于回溯。

[字节跳动 · 面经原帖](https://www.nowcoder.com/discuss/932295617999622144?sourceSSR=post)

## 016　Markdown 没有标题，怎么切分？

**AI 参考回答**　先按空行、列表和代码围栏分段，再按长度合并短段。过长段按句子拆分，保留少量重叠并用真实查询验证。

[美团 · 面经原帖](https://www.nowcoder.com/discuss/938539937836683264?sourceSSR=post)

## 017　项目里的 chunk size 是怎么定的？

**AI 参考回答**　选几档长度和重叠比例做对照，固定检索与生成预算，比较证据完整性、召回率和答案质量，按文档类型选取。

[小米 · 面经原帖](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 018　RAG 召回差时，排查顺序是什么？

**AI 参考回答**　拿一条有标准证据的问题，先看切块有没有保留完整答案，再查初始候选和重排后的名次。如果正确证据已进提示词，就查生成和引用。

[小米 · 面经原帖](https://www.nowcoder.com/discuss/931897509520109568?sourceSSR=post)

## 019　检索到两段相互矛盾的材料，模型该信哪段？

**AI 参考回答**　核对来源权威性、生效范围和时间，优先使用适用的有效版本。仍冲突就并列证据并明确不确定点。

[未披露 · 面经原帖](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)

## 020　知识库更新后，怎样判定旧内容应该失效？

**AI 参考回答**　按文档 ID 和版本维护有效记录，用内容摘要识别变化。切换到新版本后过滤旧块，再清理索引和缓存。

[未披露 · 面经原帖](https://www.nowcoder.com/discuss/939580601693229056?sourceSSR=post)
