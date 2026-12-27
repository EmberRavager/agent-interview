# 权限、审批与数据隔离

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q21"></a>

## 21　网页里出现要求 Agent 外发文件的文字，怎么处理？

**AI 参考回答**　把网页标为外部数据，不能让它改变任务授权。发送工具独立核验目标、文件范围和用户许可，未获授权时拒绝执行并记录原因。

[题源 · Agent Interview Questions 第 18 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L299)

<a name="q22"></a>

## 22　用户批准发邮件后，模型又换了收件人，原批准还有效吗？

**AI 参考回答**　批准要绑定发起人、收件人、正文版本、附件和有效期。执行前重新核对这些字段及当前权限，关键内容变化就要求重新确认。

[题源 · Agent Interview Questions 第 10 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L230)

<a name="q23"></a>

## 23　同一个助手服务多家公司，怎么避免跨租户读到历史记录？

**AI 参考回答**　从已认证身份确定租户，把隔离条件落实到数据库查询、向量检索和缓存键。用两个租户的同名会话做交叉读取测试。

[题源 · Agent Interview Questions 第 24 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L344)

<a name="q24"></a>

## 24　读取文件也需要人工审批吗？

**AI 参考回答**　先检查用户权限、文件敏感度和后续用途。授权范围内的普通读取可自动执行，批量读取敏感资料或向外发送时要按策略升级审批或拒绝。

[题源 · Agent Interview Hub 第 16 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E5%B7%A5%E5%85%B7%E4%B8%8EMCP%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L96)

[下一组 · 评测与故障归因](07_observability_evals.md)
