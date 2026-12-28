# 前端与流式交互 · 18 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 7 题](#easy) → [中等 · 7 题](#medium) → [困难 · 4 题](#hard)

<a name="easy"></a>

## 简单 · 7 题

### 091　SSE 与 WebSocket 有何区别？后者是半双工吗？

**简单 · AI 参考回答**　**SSE 主要用于服务端向客户端单向推送，WebSocket 是全双工，双方可以同时收发消息。**

聊天页面只要逐段显示回答，用 SSE 配合普通 HTTP 请求就够了。如果双方都要持续发送音频或控制信号，WebSocket 更合适。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC6455 WebSocket](https://www.rfc-editor.org/rfc/rfc6455.txt)
- 开源实现　[ws 连接与消息](https://github.com/websockets/ws/blob/master/lib/websocket.js)
- 论文与评测　[ws 测试](https://github.com/websockets/ws/blob/master/test/websocket.test.js)（测试选读）涵盖建立连接、消息与断开。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

### 092　Agent 的流式回答从模型到页面怎么传？

**简单 · AI 参考回答**　**流式显示的关键是把一次模型请求转成一串有顺序、能区分类型的页面事件。**

服务端把模型增量、工具状态和完成信号封装为带序号的事件。客户端按任务合并文本，分开显示进度和错误。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 流式事件](https://developers.openai.com/api/docs/guides/streaming-responses/)
- 开源实现　[OpenAI 流式拼接](https://github.com/openai/openai-python/blob/main/src/openai/lib/streaming/chat/_completions.py)
- 论文与评测　[OpenAI 流式测试](https://github.com/openai/openai-python/blob/main/tests/lib/chat/test_completions_streaming.py)（测试选读）核对增量和完成时的内容。
- 国内开发实践　[蚂蚁 Ant Design X](https://github.com/ant-design/x/blob/main/README-zh_CN.md)

[百度 · 牛客 · 帖子](https://www.nowcoder.com/discuss/938541608092303360?sourceSSR=post)

### 515　接到高保真 HTML 原型，如何拆解开发任务？

**简单 · AI 参考回答**　按页面和交互列出组件、数据与状态，补充空态、错误和权限分支，再对齐接口与验收条件。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)
- 开源实现　[Playwright 截图](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/screenshotter.ts)
- 论文与评测　[Design2Code](https://arxiv.org/abs/2403.03163)（摘要）网页生成可从渲染与视觉维度评估。
- 国内开发实践　[蚂蚁 Ant Design](https://github.com/ant-design/ant-design/blob/master/README-zh_CN.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-agent-development-2930700/)

### 639　最终必须汇总后再输出，怎么缓解等待感？

**简单 · AI 参考回答**　先回执任务已接收，展示真实阶段和可取消入口，并行独立步骤，汇总通过校验后再展示结论。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain 流式事件](https://docs.langchain.com/oss/python/langchain/streaming)
- 开源实现　[OpenAI 流式拼接](https://github.com/openai/openai-python/blob/main/src/openai/lib/streaming/chat/_completions.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[蚂蚁 Ant Design X](https://github.com/ant-design/x/blob/main/README-zh_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 640　工具中间过程哪些信息适合展示给用户？

**简单 · AI 参考回答**　展示当前动作、进度、需确认的影响与可查证结果，隐藏凭证、内部配置和无关原始数据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain 流式事件](https://docs.langchain.com/oss/python/langchain/streaming)
- 开源实现　[OpenAI 流式拼接](https://github.com/openai/openai-python/blob/main/src/openai/lib/streaming/chat/_completions.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[蚂蚁 Ant Design X](https://github.com/ant-design/x/blob/main/README-zh_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 647　代码生成平台为什么可能先只开放前端？

**简单 · AI 参考回答**　前端可在隔离预览中快速验证，后端涉及数据和授权风险。可先限定后端为受控接口和模拟数据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Claude Code 沙箱](https://www.anthropic.com/engineering/claude-code-sandboxing)
- 开源实现　[OpenSandbox K8s](https://github.com/alibaba/OpenSandbox/blob/main/server/opensandbox_server/services/k8s/kubernetes_service.py)
- 论文与评测　[AgentDojo](https://arxiv.org/abs/2406.13352)（摘要）评测不可信输入对工具代理安全性及任务效用的影响。
- 国内开发实践　[阿里 OpenSandbox](https://github.com/alibaba/OpenSandbox/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 758　Agent 产品怎样兼顾新手和专业用户？

**简单 · AI 参考回答**　新手入口提供任务模板和结果预览，进阶入口开放工具配置、执行轨迹与参数，两者共享任务状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)
- 开源实现　[Playwright 截图](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/screenshotter.ts)
- 论文与评测　[Design2Code](https://arxiv.org/abs/2403.03163)（摘要）网页生成可从渲染与视觉维度评估。
- 国内开发实践　[蚂蚁 Ant Design](https://github.com/ant-design/ant-design/blob/master/README-zh_CN.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-platform-intern-956575951788244992/)

<a name="medium"></a>

## 中等 · 7 题

### 328　怎样定位和修复流式响应的 Bug？

**中等 · AI 参考回答**　保存原始事件序列，模拟分片、断连和乱序，逐层对比服务端发送、代理缓冲和客户端解析。若服务端持续发送而浏览器集中收到，优先检查代理缓冲、压缩和事件末尾空行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WHATWG SSE](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- 开源实现　[SSE 分帧](https://github.com/Azure/fetch-event-source/blob/main/src/parse.ts)
- 论文与评测　[SSE 解析测试](https://github.com/Azure/fetch-event-source/blob/main/src/parse.spec.ts)（测试选读）按块输入检查事件拆分和拼接。
- 国内开发实践　[MDN 中文 SSE 实例](https://developer.mozilla.org/zh-CN/docs/Web/API/Server-sent_events/Using_server-sent_events)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

### 648　用户只给模糊需求，生成式 UI 怎么逐轮收敛？

**中等 · AI 参考回答**　先定核心操作和信息层级，给出低成本原型，再按用户反馈局部修改并保存可回退版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)
- 开源实现　[Playwright 截图](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/screenshotter.ts)
- 论文与评测　[Design2Code](https://arxiv.org/abs/2403.03163)（摘要）网页生成可从渲染与视觉维度评估。
- 国内开发实践　[蚂蚁 Ant Design](https://github.com/ant-design/ant-design/blob/master/README-zh_CN.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 907　网页生成 Agent 从用户描述到预览有哪些步骤？

**中等 · AI 参考回答**　提取页面结构与交互要求，生成组件并构建，在隔离环境渲染预览，检查关键交互后返回可编辑代码。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Playwright 上下文](https://playwright.dev/docs/browser-contexts)
- 开源实现　[Playwright BrowserContext](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/browserContext.ts)
- 论文与评测　[Design2Code](https://arxiv.org/abs/2403.03163)（摘要）网页生成可从渲染与视觉维度评估。
- 国内开发实践　[蚂蚁 Ant Design](https://github.com/ant-design/ant-design/blob/master/README-zh_CN.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

### 908　网页生成的质量检查节点失败后怎么处理？

**中等 · AI 参考回答**　区分编译、运行和视觉错误，附最小报错或截图定位到组件，定向修复后重测，超限返回上个可用版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Playwright 上下文](https://playwright.dev/docs/browser-contexts)
- 开源实现　[Playwright BrowserContext](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/browserContext.ts)
- 论文与评测　[Design2Code](https://arxiv.org/abs/2403.03163)（摘要）网页生成可从渲染与视觉维度评估。
- 国内开发实践　[蚂蚁 Ant Design](https://github.com/ant-design/ant-design/blob/master/README-zh_CN.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

### 909　如何在工具调用期间持续展示网页生成进度？

**中等 · AI 参考回答**　将文本、工具参数增量和执行状态分成不同事件，按调用 ID 聚合，参数完整且通过校验后才执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 流式事件](https://developers.openai.com/api/docs/guides/streaming-responses/)
- 开源实现　[OpenAI 流式拼接](https://github.com/openai/openai-python/blob/main/src/openai/lib/streaming/chat/_completions.py)
- 论文与评测　[OpenAI 流式测试](https://github.com/openai/openai-python/blob/main/tests/lib/chat/test_completions_streaming.py)（测试选读）核对增量和完成时的内容。
- 国内开发实践　[蚂蚁 Ant Design X](https://github.com/ant-design/x/blob/main/README-zh_CN.md)

[小天才 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xtc-ai-application-943115023751053312/)

### 937　React 和 Vue 的组件更新机制有什么区别？

**中等 · AI 参考回答**　React 常由状态变化触发重新渲染与协调，Vue 通过响应式依赖跟踪触发相应渲染副作用，两者都可批量更新。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Vue 渲染](https://vuejs.org/guide/extras/rendering-mechanism.html)
- 开源实现　[Vue 渲染器](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/renderer.ts)
- 论文与评测　[Vue 渲染测试](https://github.com/vuejs/core/blob/main/packages/runtime-core/__tests__/rendererComponent.spec.ts)（测试选读）核对组件状态变化与更新。
- 国内开发实践　[Vue 中文渲染实践](https://cn.vuejs.org/guide/extras/rendering-mechanism.html)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-fullstack-first-round-2916133/)

### 949　检索前要先跑模型改写，用户一直等不到首字怎么办？

**中等 · AI 参考回答**　先发真实阶段事件，原问题与改写可并行检索，给改写设超时，证据到齐后再流式生成答案。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[LangChain 流式事件](https://docs.langchain.com/oss/python/langchain/streaming)
- 开源实现　[OpenAI 流式拼接](https://github.com/openai/openai-python/blob/main/src/openai/lib/streaming/chat/_completions.py)
- 论文与评测　[The Tail at Scale · 扇出与尾延迟](https://research.google/pubs/the-tail-at-scale/)（摘要）研究说明分布式扇出会放大长尾请求的影响。
- 国内开发实践　[蚂蚁 Ant Design X](https://github.com/ant-design/x/blob/main/README-zh_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-algorithm-second-round-932657562825027584/)

<a name="hard"></a>

## 困难 · 4 题

### 191　前端断线重连后如何接收遗漏消息？

**困难 · AI 参考回答**　原生 EventSource 重连时可带 Last-Event-ID。服务端按任务和用户核验游标，重放之后的事件，客户端按 ID 去重。事件过期就先取快照。刷新页面重建连接时要自行恢复游标。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WHATWG SSE](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- 开源实现　[fetch-event-source 重连](https://github.com/Azure/fetch-event-source/blob/main/src/fetch.ts)
- 论文与评测　[WPT SSE ID](https://github.com/web-platform-tests/wpt/blob/master/eventsource/format-field-id.any.js)（测试选读）检查事件 ID 字段。
- 国内开发实践　[MDN 中文 SSE 实例](https://developer.mozilla.org/zh-CN/docs/Web/API/Server-sent_events/Using_server-sent_events)

[作业帮 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/zuoyebang-agent-dev-first-round-2916240/)

### 461　工具参数分段到达前端，怎样拼接和处理断流？

**困难 · AI 参考回答**　先按响应和工具调用索引归组，收到调用 ID 后建立映射，后续分片可能没有 ID。按流顺序拼接参数，完整结束再解析并由服务端校验授权。中途断流就标记未完成。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 流式事件](https://developers.openai.com/api/docs/guides/streaming-responses/)
- 开源实现　[OpenAI 流式拼接](https://github.com/openai/openai-python/blob/main/src/openai/lib/streaming/chat/_completions.py)
- 论文与评测　[OpenAI 流式测试](https://github.com/openai/openai-python/blob/main/tests/lib/chat/test_completions_streaming.py)（测试选读）核对增量和完成时的内容。
- 国内开发实践　[蚂蚁 Ant Design X](https://github.com/ant-design/x/blob/main/README-zh_CN.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 896　仪表盘、中控和 HUD 如何保持多屏信息一致？

**困难 · AI 参考回答**　单一状态源发布带版本的事件，按屏幕职责渲染。乱序更新丢弃，断连重连后拉取完整快照。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS 设备影子](https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html)
- 开源实现　[Paho MQTT](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/src/paho/mqtt/client.py)
- 论文与评测　[Paho 客户端测试](https://github.com/eclipse-paho/paho.mqtt.python/blob/master/tests/test_client.py)（测试选读）检查客户端状态和重连路径。
- 国内开发实践　[EMQX 消息](https://docs.emqx.com/zh/emqx/latest/messaging/mqtt-concepts.html)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 936　React Fiber 为什么适合拆分渲染工作？

**困难 · AI 参考回答**　Fiber 把渲染拆成带优先级的工作单元，并发渲染时可以让出主线程、暂停或重做低优先级工作。提交 DOM 变更仍需要一致地完成，所以渲染过程要保持纯净。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[React 并发渲染](https://react.dev/blog/2022/03/29/react-v18)
- 开源实现　[React 工作循环](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/ReactFiberWorkLoop.js)
- 论文与评测　[React 增量测试](https://github.com/facebook/react/blob/main/packages/react-reconciler/src/__tests__/ReactIncremental-test.js)（测试选读）分段渲染需要观察中断和提交时机。
- 国内开发实践　[React 中文渲染实践](https://zh-hans.react.dev/learn/render-and-commit)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-fullstack-first-round-2916133/)
