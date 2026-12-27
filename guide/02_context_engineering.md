# 上下文、记忆与 RAG

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q05"></a>

## 05　对话压缩后，用户明确说过的限制丢了怎么办？

**AI 参考回答**　把预算、禁用操作和已确认的选择单独存为结构化状态，摘要只保留讨论过程。压缩后对照原始约束检查，缺项就回读相关对话。

[题源 · Agent 岗位面试题解 第 2 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/04-prompt-context-cost.md#L15)

<a name="q06"></a>

## 06　知识库能搜到意思相近的段落，却找不到具体型号，怎么改？

**AI 参考回答**　型号依赖精确字符匹配，先检查分词是否拆坏型号。并行做关键词和向量召回，合并后重排，用包含相似型号的查询验证命中率。

[题源 · Agent Interview Hub 第 53 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-RAG%E4%B8%8E%E6%A3%80%E7%B4%A2%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L123)

<a name="q07"></a>

## 07　RAG 回答错了，怎么判断该改切块、召回还是重排？

**AI 参考回答**　拿一条有标准证据的问题，先看切块有没有保留完整答案，再查初始候选和重排后的名次。如果正确证据已进提示词，就查生成和引用。

[题源 · Agent Interview Hub 第 57 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-RAG%E4%B8%8E%E6%A3%80%E7%B4%A2%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L231)

<a name="q08"></a>

## 08　新旧两版政策都被搜到了，怎么避免引用过期条款？

**AI 参考回答**　按业务发生日期、适用地区和生效区间筛选，保留条款号与原文链接。若两份有效文件仍冲突，列出差异，交由业务方确认。

[题源 · Agent 岗位面试题解 第 6 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/05-rag-retrieval.md#L55)

[下一组 · 工具调用、MCP 与 Skills](03_tools_protocols.md)
