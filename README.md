# Agent Atlas

**用公开面经练习 Agent 工程面试，学会把自己做过的项目讲到经得起追问。**

说到「请求超时」，很多人第一反应是「加重试」。面试官接着问「万一上一次已经成功了呢」，你会怎么答？

Agent Atlas 把国内公开面经里的问题按场景串起来。每一组都可以拿来练同一件事，讲清你会怎么选、凭什么这么选，以及什么条件会让你改主意。

[在线练习](https://emberravager.github.io/agent-interview/guide/) · [考前速刷 15 题](guide/selected.md) · [按专题复习](#按考点复习) · [查回答依据](https://emberravager.github.io/agent-interview/guide/?review=1) · [面经来源](guide/sources.md) · [纠错与投稿](https://github.com/EmberRavager/agent-interview/issues/new)

## 先用一分钟，完整答一道题

> **[第 41 题](guide/selected.md#pick41)**　工单创建超时，但外部系统可能已写入，如何恢复？

先别看答案。用自己的话说一遍，再检查这四点有没有遗漏。

1. **结论**　我现在会先做什么？
2. **理由**　从这次超时，我能确定什么，还有什么不知道？
3. **例子**　如果工单已经建好，只是响应没回来，照我的方案往下走会怎样？
4. **边界**　如果平台连查询工单的接口都没有，我还敢自动重试吗？

<details>
<summary>答完再展开，对照你的判断依据</summary>

先把任务标记为结果未知，用提交前保存的请求号查工单。查到就补记单号，确认未执行才重发。下游支持幂等时复用原键与参数。既不能查询也没有去重契约时转人工对账，避免一单变两单。

关键在于分清「我没收到结果」和「对方没执行」。你如果回答了「先查一下」，试着再说清楚用什么查、查到什么才可以继续。回到[原题与依据](guide/selected.md#pick41)，可以核对你的方案依赖了哪些接口约定。

</details>

**接着换一个条件。** 同一项任务先后交给了两个 Worker，之前那个又恢复了运行。[Fencing Token 怎么避免新旧 Worker 相互覆盖？](guide/selected.md#pick44)

## 用这套题练什么

全库共 1000 道题，按 27 个专题整理，题目来自 190 篇公开面经。选一个适合今天的入口即可。

| 如果你卡在这里 | 从这里开始 | 怎样知道有进步 |
| --- | --- | --- |
| 看着答案都懂，合上就说不出 | [速刷 15 题](guide/selected.md) | 不看提示，用一分钟独立讲完一道题。 |
| 做过项目，追问两句就卡住 | [10 组场景 · 精选 65 题](guide/selected.md) | 把同一场景下的题连起来，说出新条件改变了哪一步。 |
| 能说出结论，举不出依据 | [已对照四层资料的题目](https://emberravager.github.io/agent-interview/guide/?review=1) | 找到一条支持判断的原始资料，再说清它的适用范围。 |

精选题取自 20 篇社区帖子，按练习场景重新编排。[在线版](https://emberravager.github.io/agent-interview/guide/)支持按公司、专题、来源和本期新增筛选，也可以从结果中随机抽取最多 10 题。收藏和进度保存在当前浏览器。可以在「学习进度」区域导出 JSON 备份，并在另一设备上预览后合并；冲突时保留本机学习状态，未完成的练习轮次不随备份迁移。

## 题目和答案分别从哪里来

题干根据公开面经转述，保留会影响解法的条件。题源说明问题的出处，**参考回答由 AI 撰写**，可用于自测。面试经历未逐一独立核实，部分原帖只开放节选。

- **社区帖子**　26 篇，183 题。链接到牛客或 LINUX DO 的公开帖子，包含个人自述和社区作者整理。
- **面经整理**　164 篇，817 题。链接到面灵面经转述页，未逐条核对最初发帖人的原文。

**第 03 期回答进度**　1000 / 1000 题完成四层资料对照，0 题待复核。可查阅 [770 份技术资料](guide/research.md)。

| 查阅顺序 | 要核对的事 |
| --- | --- |
| P0 · 官方文档与工程博客 | 接口或框架承诺了什么，在哪些版本成立？ |
| P1 · 开源实现与测试 | 代码如何处理失败和边界条件？ |
| P2 · 论文、技术报告与评测 | 实验设置能否支持这个结论？ |
| P3 · 国内工程实践 | 真实部署时做了哪些取舍，前提能否迁移？ |

同一团队的多份材料可能共享证据。国内实践包括开源项目和中文开发教程。原答案准确的保留，缺少条件或有错误的修订。测试选读表示查阅上游测试代码。工程选型包含编辑判断，论文阅读范围和源码文件指纹见资料索引。本库没有逐一复现实验或验证企业生产效果。

[查看可运行样例](https://emberravager.github.io/agent-interview/guide/?examples=1) · 在仓库根目录运行 `python3 check_examples.py`，按题号检查算法边界和小规模枚举结果。部分样例只核对预期输出，不验证复杂度或生产可靠性。

## 从简单到困难

[简单 · 327 题](https://emberravager.github.io/agent-interview/guide/?level=easy) → [中等 · 402 题](https://emberravager.github.io/agent-interview/guide/?level=medium) → [困难 · 271 题](https://emberravager.github.io/agent-interview/guide/?level=hard)

简单题练概念和基本流程，中等题练实现与排查，困难题练多重约束下的取舍和验证。难度按答题所需的推理和工程经验划分，供复习参考。全库和专题默认由易到难，同一档内保留原题号。精选与速刷沿用追问顺序。

## 按考点复习

点击专题可直接阅读 Markdown 版。最后一列给出一道真实收录的题目。

### Agent 原理与开发 · 228 题

| 专题 | 题数 | 简单 | 中等 | 困难 | 面试问题举例 |
| --- | ---: | ---: | ---: | ---: | --- |
| [Agent 架构与推理](guide/01_architecture.md) | 38 | [19](guide/01_architecture.md#easy) | [12](guide/01_architecture.md#medium) | [7](guide/01_architecture.md#hard) | 最大重规划次数如何设定？ |
| [Agent 编排与框架](guide/21_frameworks.md) | 31 | [11](guide/21_frameworks.md#easy) | [12](guide/21_frameworks.md#medium) | [8](guide/21_frameworks.md#hard) | Deep Agents 为什么要把模型适配与执行框架解耦？ |
| [MCP 与工具调用](guide/04_tools.md) | 52 | [26](guide/04_tools.md#easy) | [18](guide/04_tools.md#medium) | [8](guide/04_tools.md#hard) | 工具结果为什么要单独使用 Tool Message？ |
| [多智能体协作](guide/08_coordination.md) | 32 | [5](guide/08_coordination.md#easy) | [15](guide/08_coordination.md#medium) | [12](guide/08_coordination.md#hard) | 怎样让子 Agent 在执行中使用主 Agent 的部分上下文？ |
| [提示词工程](guide/19_prompts.md) | 16 | [11](guide/19_prompts.md#easy) | [3](guide/19_prompts.md#medium) | [2](guide/19_prompts.md#hard) | 提示词已要求只输出 JSON，仍混入解释文本怎么办？ |
| [Harness 与 AI 编程](guide/07_harness.md) | 59 | [14](guide/07_harness.md#easy) | [31](guide/07_harness.md#medium) | [14](guide/07_harness.md#hard) | 多文件补丁如何避免只改成功一半？ |

### 知识与记忆 · 162 题

| 专题 | 题数 | 简单 | 中等 | 困难 | 面试问题举例 |
| --- | ---: | ---: | ---: | ---: | --- |
| [RAG 与知识库](guide/02_retrieval.md) | 62 | [18](guide/02_retrieval.md#easy) | [33](guide/02_retrieval.md#medium) | [11](guide/02_retrieval.md#hard) | Markdown 中的图片和无序列表怎样入库才不拖慢保存？ |
| [召回与重排](guide/20_ranking.md) | 47 | [14](guide/20_ranking.md#easy) | [22](guide/20_ranking.md#medium) | [11](guide/20_ranking.md#hard) | 千万级文档检索只调向量库参数为何可能无效？ |
| [上下文与记忆](guide/03_context.md) | 53 | [23](guide/03_context.md#easy) | [23](guide/03_context.md#medium) | [7](guide/03_context.md#hard) | 摘要压缩任务交给小模型还是大模型？ |

### 可靠性与上线 · 162 题

| 专题 | 题数 | 简单 | 中等 | 困难 | 面试问题举例 |
| --- | ---: | ---: | ---: | ---: | --- |
| [运行时与故障恢复](guide/05_runtime.md) | 39 | [7](guide/05_runtime.md#easy) | [16](guide/05_runtime.md#medium) | [16](guide/05_runtime.md#hard) | 长任务运行中用户又发来新问题，系统怎么处理？ |
| [安全权限与隔离](guide/18_security.md) | 30 | [9](guide/18_security.md#easy) | [11](guide/18_security.md#medium) | [10](guide/18_security.md#hard) | 内容安全评测集怎样避免只测到明显违规文本？ |
| [评测与优化](guide/06_evaluation.md) | 78 | [20](guide/06_evaluation.md#easy) | [36](guide/06_evaluation.md#medium) | [22](guide/06_evaluation.md#hard) | 怎样把人工失败归因逐步自动化？ |
| [部署与可观测性](guide/26_deployment.md) | 15 | [7](guide/26_deployment.md#easy) | [2](guide/26_deployment.md#medium) | [6](guide/26_deployment.md#hard) | 调用大模型 API 失败，从哪些层面定位？ |

### 模型与算法 · 119 题

| 专题 | 题数 | 简单 | 中等 | 困难 | 面试问题举例 |
| --- | ---: | ---: | ---: | ---: | --- |
| [模型与训练](guide/11_models.md) | 22 | [11](guide/11_models.md#easy) | [5](guide/11_models.md#medium) | [6](guide/11_models.md#hard) | AdamW 为什么把权重衰减从梯度更新中分离？ |
| [推理与性能优化](guide/17_inference.md) | 15 | [5](guide/17_inference.md#easy) | [4](guide/17_inference.md#medium) | [6](guide/17_inference.md#hard) | Rollout 使用 GPU 生成，为何利用率仍可能很低？ |
| [微调与强化学习](guide/23_tuning.md) | 38 | [8](guide/23_tuning.md#easy) | [10](guide/23_tuning.md#medium) | [20](guide/23_tuning.md#hard) | 为什么 DPO 训练时偏好与非偏好答案的概率可能同时降低？ |
| [多模态应用](guide/22_multimodal.md) | 44 | [14](guide/22_multimodal.md#easy) | [17](guide/22_multimodal.md#medium) | [13](guide/22_multimodal.md#hard) | 视觉智能客服从接收图片到给出建议怎样设计？ |

### 产品与项目 · 107 题

| 专题 | 题数 | 简单 | 中等 | 困难 | 面试问题举例 |
| --- | ---: | ---: | ---: | ---: | --- |
| [业务场景设计](guide/09_scenarios.md) | 57 | [10](guide/09_scenarios.md#easy) | [29](guide/09_scenarios.md#medium) | [18](guide/09_scenarios.md#hard) | 商品审核什么时候需要 Agent 而非一次多模态分类？ |
| [搜索与推荐系统](guide/27_recommendation.md) | 17 | [5](guide/27_recommendation.md#easy) | [3](guide/27_recommendation.md#medium) | [9](guide/27_recommendation.md#hard) | PyTorch 中怎样实现双塔的批内匹配前向计算？ |
| [前端与流式交互](guide/25_frontend.md) | 18 | [7](guide/25_frontend.md#easy) | [7](guide/25_frontend.md#medium) | [4](guide/25_frontend.md#hard) | 检索前要先跑模型改写，用户一直等不到首字怎么办？ |
| [项目复盘](guide/16_projects.md) | 15 | [8](guide/16_projects.md#easy) | [4](guide/16_projects.md#medium) | [3](guide/16_projects.md#hard) | 简历写企业级 RAG，需要展示哪些可核实差异？ |

### 工程基础与手写 · 222 题

| 专题 | 题数 | 简单 | 中等 | 困难 | 面试问题举例 |
| --- | ---: | ---: | ---: | ---: | --- |
| [服务与工程实践](guide/10_engineering.md) | 34 | [11](guide/10_engineering.md#easy) | [15](guide/10_engineering.md#medium) | [8](guide/10_engineering.md#hard) | 模型 RPC 耗时长，怎样划分同步和异步调用？ |
| [数据库与中间件](guide/12_storage.md) | 71 | [21](guide/12_storage.md#easy) | [25](guide/12_storage.md#medium) | [25](guide/12_storage.md#hard) | 百亿级商品的增删改查如何设计表与索引？ |
| [Java 与并发](guide/13_java.md) | 31 | [11](guide/13_java.md#easy) | [11](guide/13_java.md#medium) | [9](guide/13_java.md#hard) | BeanFactory 和 ApplicationContext 的职责有何区别？ |
| [Python 与异步](guide/24_python.md) | 12 | [7](guide/24_python.md#easy) | [5](guide/24_python.md#medium) | — | Python 与 Java 多线程执行计算任务有何差异？ |
| [网络与操作系统](guide/14_systems.md) | 23 | [15](guide/14_systems.md#easy) | [3](guide/14_systems.md#medium) | [5](guide/14_systems.md#hard) | WebRTC 前向纠错挤占带宽时怎样优化？ |
| [算法与手写题](guide/15_coding.md) | 51 | [10](guide/15_coding.md#easy) | [30](guide/15_coding.md#medium) | [11](guide/15_coding.md#hard) | 100 元分给 10 人且每人不超过 90 元，如何随机分配？ |

## 纠错与贡献

[提交问题](https://github.com/EmberRavager/agent-interview/issues/new)时，请附题号、具体争议和可公开查阅的出处。投稿请标出原帖里的问题位置，去除隐私和保密内容。收录时合并同类题，保留改变解法的追问，不收录自拟预测题。

<details>
<summary>维护题库和重新生成文档</summary>

1. 在 [bank.js](guide/bank.js) 的题目数组末尾追加条目，用 difficulty 字段标注难度（1 简单、2 中等、3 困难）。保留历史 ID，以免读者的收藏失效。
2. 新增或修改答案时，分别核对四层资料。在 `references` 记录名称、网址与层级，源码补充 Git blob，研究补充阅读范围和发现。按顺序填写四个 `evidence` 引用及 `reviewed` 日期。
3. 在仓库根目录运行 `node build.mjs`。检查生成的主页、专题、精选和资料索引，并核对在线版的期次与统计。主页由脚本生成，调整结构请修改 `build.mjs`。
4. 构建会检查每题的四层引用和日期。复核资料是否切题时，请区分直接依据与相关案例。
5. 检查进度备份的合并与格式校验可运行 `node --test tests/progress-backup.test.cjs`。安装 Playwright 和 Chromium 后，用 `python3 -m unittest discover -s tests -v` 检查桌面、移动端及存储失败时的真实浏览器交互。

</details>

<details>
<summary>收录历史</summary>

- 第 03 期新增 500 道（501–1000），重排为 6 个方向、27 个专题，保留题号和收藏。
- 第 02 期新增 400 道（101–500），补充模型、数据库、并发、算法和项目复盘等内容。工程基础题来自涉及 Agent 的开发、全栈及算法岗位面经。
- 第 01 期收录 100 道（001–100）。

计划每两周检索一次公开面经，优先更新过时答案、补充新考点和核对原帖。

</details>
