# 前端与流式交互 · 18 题

[专题目录](README.md) · [面经来源](sources.md)

## 091　SSE 与 WebSocket 有何区别？后者是半双工吗？

**AI 参考回答**　WebSocket 支持全双工通信。SSE 通过 HTTP 响应持续向客户端推送事件，反向指令通常另发请求。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 092　Agent 的流式回答从模型到页面怎么传？

**AI 参考回答**　服务端把模型增量、工具状态和完成信号封装为带序号的事件。客户端按任务合并文本，分开显示进度和错误。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

## 191　前端断线重连后如何接收遗漏消息？

**AI 参考回答**　按任务持久化带序号的事件，凭最后已读位置补发并去重。超出保留期先取快照。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

## 328　怎样定位和修复流式响应的 Bug？

**AI 参考回答**　保存原始事件序列，模拟分片、断连和乱序，逐层对比服务端发送、代理缓冲和客户端解析。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 461　工具参数分段到达前端，怎样拼接和处理断流？

**AI 参考回答**　按调用 ID 和序号分别缓存增量，结束信号到达后才解析校验。断流时显示未完成，禁止执行半截参数。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 515　接到高保真 HTML 原型，如何拆解开发任务？

**AI 参考回答**　按页面和交互列出组件、数据与状态，补充空态、错误和权限分支，再对齐接口与验收条件。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-agent-development-2930700/)

## 639　最终必须汇总后再输出，怎么缓解等待感？

**AI 参考回答**　先回执任务已接收，展示真实阶段和可取消入口，并行独立步骤，汇总通过校验后再展示结论。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 640　工具中间过程哪些信息适合展示给用户？

**AI 参考回答**　展示当前动作、进度、需确认的影响与可查证结果，隐藏凭证、内部配置和无关原始数据。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 647　代码生成平台为什么可能先只开放前端？

**AI 参考回答**　前端可在隔离预览中快速验证，后端涉及数据和授权风险。可先限定后端为受控接口和模拟数据。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 648　用户只给模糊需求，生成式 UI 怎么逐轮收敛？

**AI 参考回答**　先定核心操作和信息层级，给出低成本原型，再按用户反馈局部修改并保存可回退版本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 758　Agent 产品怎样兼顾新手和专业用户？

**AI 参考回答**　新手入口提供任务模板和结果预览，进阶入口开放工具配置、执行轨迹与参数，两者共享任务状态。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

## 896　仪表盘、中控和 HUD 如何保持多屏信息一致？

**AI 参考回答**　单一状态源发布带版本的事件，按屏幕职责渲染。乱序更新丢弃，断连重连后拉取完整快照。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 907　网页生成 Agent 从用户描述到预览有哪些步骤？

**AI 参考回答**　提取页面结构与交互要求，生成组件并构建，在隔离环境渲染预览，检查关键交互后返回可编辑代码。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 908　网页生成的质量检查节点失败后怎么处理？

**AI 参考回答**　区分编译、运行和视觉错误，附最小报错或截图定位到组件，定向修复后重测，超限返回上个可用版本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 909　如何在工具调用期间持续展示网页生成进度？

**AI 参考回答**　将文本、工具参数增量和执行状态分成不同事件，按调用 ID 聚合，参数完整且通过校验后才执行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

## 936　React Fiber 为什么适合拆分渲染工作？

**AI 参考回答**　把组件工作表示为可遍历的工作单元，渲染阶段可按优先级让出执行权，提交阶段统一更新界面。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-fullstack-first-round-2916133/)

## 937　React 和 Vue 的组件更新机制有什么区别？

**AI 参考回答**　React 常由状态变化触发重新渲染与协调，Vue 通过响应式依赖跟踪触发相应渲染副作用，两者都可批量更新。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-fullstack-first-round-2916133/)

## 949　检索前要先跑模型改写，用户一直等不到首字怎么办？

**AI 参考回答**　先发真实阶段事件，原问题与改写可并行检索，给改写设超时，证据到齐后再流式生成答案。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)
