# 工具调用、MCP 与 Skills

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q09"></a>

## 09　Function Calling、MCP 和 Skill 在一次任务里各管什么？

**AI 参考回答**　模型用 Function Calling 表达调用意图，应用可通过 MCP 发现和调用外部工具。Skill 封装某类任务的步骤与资源，例如按团队规范审查代码。

[题源 · Agent 岗位面试题解 第 5 题](https://github.com/yimengyisheng/agent-interview-qa/blob/d4ab317d71dba3afd3aca69b45a6b1f2b1eb4cac/docs/02-ai-coding-tools.md#L63)

<a name="q10"></a>

## 10　工具从 10 个涨到 1000 个，每轮都要把说明发给模型吗？

**AI 参考回答**　先按用户权限过滤，再按任务检索少量候选，只加载候选的完整参数定义。用标注任务检查正确工具能否入选，再衡量节省的 token。

[题源 · Agent Interview Hub 第 14 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E5%B7%A5%E5%85%B7%E4%B8%8EMCP%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L42)

<a name="q11"></a>

## 11　工具参数完全符合 JSON Schema，为什么还要拦截？

**AI 参考回答**　格式正确只说明数据形状合规。服务端仍要验证资源归属、金额上限和当前业务状态，例如用户不能靠传入别人的订单号申请退款。

[题源 · Agent Interview Hub 第 17 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E5%B7%A5%E5%85%B7%E4%B8%8EMCP%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L123)

<a name="q12"></a>

## 12　三个工具可以并行调用，其中一个失败了，要全部重跑吗？

**AI 参考回答**　先看依赖关系。保留仍有效的成功结果，只重试可安全重试的失败分支。缺失必要数据就暂停下游，可选数据缺失则明确标注。

[题源 · Agent Interview Hub 第 23 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E5%B7%A5%E5%85%B7%E4%B8%8EMCP%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L285)

[下一组 · 任务恢复与并发写入](04_runtime_durable_execution.md)
