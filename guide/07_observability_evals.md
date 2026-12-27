# 评测与故障归因

第 01 期 · [分类目录](README.md) · [全部题目](09_interview_roadmap.md)

<a name="q25"></a>

## 25　换了更强的模型，任务成功率却下降，先查什么？

**AI 参考回答**　固定样本、工具和配置，对比新旧执行轨迹的第一个分歧。先排查参数解析、工具选择和截断，再单独调整一个变量验证原因。

[题源 · Agent Interview Hub 第 69 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E8%AF%84%E6%B5%8B%E4%B8%8E%E5%BD%92%E5%9B%A0%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L69)

<a name="q26"></a>

## 26　怎么把一次线上失败变成以后能反复跑的测试？

**AI 参考回答**　脱敏保存输入、配置和关键工具返回，用模拟服务重放。把预期结果和禁止动作写成断言，先让旧版本复现失败，再验证修复。

[题源 · Agent Interview Hub 第 70 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E8%AF%84%E6%B5%8B%E4%B8%8E%E5%BD%92%E5%9B%A0%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L96)

<a name="q27"></a>

## 27　简历写准确率从 70% 升到 90%，面试官会要哪些证据？

**AI 参考回答**　交代样本量、抽样方法、正确判定标准和测试集是否独立。用同一批样本复测两版，给出分场景结果，并说明增加了 20 个百分点。

[题源 · Agent Interview Hub 第 75 题](https://github.com/Zchary1106/agent-interview-hub/blob/e5b92617455e5ecc105162a22a42796c3041162d/%E9%80%9A%E7%94%A8%E7%9F%A5%E8%AF%86/2026-10-%E8%AF%84%E6%B5%8B%E4%B8%8E%E5%BD%92%E5%9B%A0%E9%9D%A2%E8%AF%95%E9%A2%98%E4%B8%8E%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88.md#L231)

<a name="q28"></a>

## 28　用另一个大模型给答案打分，怎么知道它评得准？

**AI 参考回答**　先用人工复核样本校准评分规则，交换候选答案顺序检查位置偏差。能用程序判定的项目直接写断言，争议样本交给人复核。

[题源 · Agent Interview Questions 第 41 题](https://github.com/oujingzhou/agent-interview-questions/blob/9b5656e2a366b34d3cc8ca47a5dfd65ef03f8ff5/README.md#L505)

[下一组 · 流式交互、容量与成本](08_production_system_design.md)
