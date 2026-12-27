# Python 与异步 · 12 题

[专题目录](README.md) · [面经来源](sources.md)

## 471　FastAPI 的异步接口如何处理并发？

**AI 参考回答**　协程在等待异步 I/O 时交还事件循环。同步阻塞操作要移出循环，CPU 密集任务可用进程。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 472　Python 类中 __new__、__init__ 与 super() 有什么关系？

**AI 参考回答**　__new__ 创建实例，__init__ 初始化实例，super() 依方法解析顺序委托下一个实现。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 627　CPython 的 GIL 限制了什么？

**AI 参考回答**　常规启用 GIL 的构建中，同一解释器通常一次只允许一个线程执行 Python 字节码。阻塞 I/O 可释放它。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

## 628　装饰器怎样改变函数行为？

**AI 参考回答**　定义时将函数传给装饰器，用其返回对象替换原绑定。包装函数可在调用前后增加逻辑。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

## 629　迭代器与可迭代对象有什么区别？

**AI 参考回答**　可迭代对象能提供迭代器。迭代器通过 next 逐个产生值，耗尽时抛出 StopIteration。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

## 788　Python 怎么校验大模型返回的 JSON？

**AI 参考回答**　用 Pydantic 定义字段、类型与约束，调用 model_validate_json，捕获校验错误后按字段反馈。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

## 789　FastAPI、Starlette 和 Uvicorn 如何分工？

**AI 参考回答**　Uvicorn 接收网络请求并运行 ASGI 应用，Starlette 提供路由和中间件，FastAPI 增加参数校验与接口描述。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

## 790　元组不可变，为什么其中的列表仍可修改？

**AI 参考回答**　元组固定的是元素引用，引用指向的列表仍可原地修改，但不能把这个位置换成另一个对象。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

## 813　如何用 Python 装饰器记录工具耗时并透传参数？

**AI 参考回答**　包装函数接收 *args 和 **kwargs，调用原函数并返回结果，在 finally 记录耗时，用 wraps 保留元信息。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 814　带参数装饰器为什么通常多一层函数？

**AI 参考回答**　外层接收配置并返回装饰器，中层接收被装饰函数，内层包装实际调用。无参数时省掉配置层。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

## 878　FastAPI 请求 URL 如何匹配到处理函数？

**AI 参考回答**　底层 Starlette 按顺序匹配路径模式和请求方法，提取参数后交给 FastAPI 做依赖解析与校验。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

## 879　Python 与 Java 多线程执行计算任务有何差异？

**AI 参考回答**　启用 GIL 的 CPython 同一解释器通常只能由一个线程执行 Python 字节码，Java 线程可在多核并行执行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)
