# 任务恢复与并发写入

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q13"></a>

## 13　创建工单超时，重启后能直接再建一张吗？

**AI 参考回答**　先按发送前保存的业务请求号查工单。已创建就补记结果，支持幂等时可用原键重试。若查询有延迟且无法去重，先对账，避免重复创建。

[题源 · Agent Interview Hub 第 25 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E7%8A%B6%E6%80%81%E4%B8%8E%E6%81%A2%E5%A4%8D%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L15)

<a name="q14"></a>

## 14　旧 Worker 卡住后又恢复了，怎么防止它覆盖新结果？

**AI 参考回答**　每次接管都递增租约编号，写入时由存储层原子校验编号和租约有效性。旧编号写入失败就停止执行。外部操作还需单独做幂等。

[题源 · Agent Interview Hub 第 28 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E7%8A%B6%E6%80%81%E4%B8%8E%E6%81%A2%E5%A4%8D%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L96)

<a name="q15"></a>

## 15　第六步执行时进程崩了，如何判断从哪里继续？

**AI 参考回答**　读取持久化的步骤记录，复用已完成步骤的输出。第六步若可能已产生外部影响，先查回执，再决定补记、重试或人工核对。

[题源 · Agent Interview Hub 第 34 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E7%8A%B6%E6%80%81%E4%B8%8E%E6%81%A2%E5%A4%8D%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L258)

<a name="q16"></a>

## 16　用户点了取消，为什么后台还可能继续执行？

**AI 参考回答**　取消信号到达前，请求可能已经发出。先持久化取消意图，禁止调度新步骤，再通知下游取消。已受理的动作要查最终状态，必要时补偿。

[题源 · Agent Interview Hub 第 33 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E7%8A%B6%E6%80%81%E4%B8%8E%E6%81%A2%E5%A4%8D%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L231)

[下一组 · Coding Agent 与研发实践](05_harness_coding_agents.md)
