# Python 与异步 · 12 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 7 题](#easy) → [中等 · 5 题](#medium)

<a name="easy"></a>

## 简单 · 7 题

### 627　CPython 的 GIL 限制了什么？

**简单 · AI 参考回答**　常规启用 GIL 的构建中，同一解释器通常一次只允许一个线程执行 Python 字节码。阻塞 I/O 可释放它。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python threading](https://docs.python.org/3/library/threading.html)
- 开源实现　[CPython GIL](https://github.com/python/cpython/blob/main/Python/ceval_gil.c)
- 论文与评测　[CPython 线程测试](https://github.com/python/cpython/blob/main/Lib/test/test_threading.py)（测试选读）并发正确性仍需与性能分开测量。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

### 628　装饰器怎样改变函数行为？

**简单 · AI 参考回答**　定义时将函数传给装饰器，用其返回对象替换原绑定。包装函数可在调用前后增加逻辑。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python functools](https://docs.python.org/3/library/functools.html)
- 开源实现　[CPython functools](https://github.com/python/cpython/blob/main/Lib/functools.py)
- 论文与评测　[Python 装饰器测试](https://github.com/python/cpython/blob/main/Lib/test/test_decorators.py)（测试选读）验证参数与装饰顺序。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

### 629　迭代器与可迭代对象有什么区别？

**简单 · AI 参考回答**　可迭代对象能提供迭代器。迭代器通过 next 逐个产生值，耗尽时抛出 StopIteration。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 数据模型](https://docs.python.org/3/reference/datamodel.html)
- 开源实现　[CPython type](https://github.com/python/cpython/blob/main/Objects/typeobject.c)
- 论文与评测　[CPython 对象测试](https://github.com/python/cpython/blob/main/Lib/test/test_descr.py)（测试选读）检查特殊方法、容器与继承语义。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-backend-2936390/)

### 788　Python 怎么校验大模型返回的 JSON？

**简单 · AI 参考回答**　用 Pydantic 定义字段、类型与约束，调用 model_validate_json，捕获校验错误后按字段反馈。需要拒绝额外字段时配置 extra='forbid'，并单独校验业务权限。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Pydantic · 字段与模型级校验](https://docs.pydantic.dev/latest/concepts/validators/)
- 开源实现　[Pydantic · model_validator](https://github.com/pydantic/pydantic/blob/main/pydantic/functional_validators.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

### 789　FastAPI、Starlette 和 Uvicorn 如何分工？

**简单 · AI 参考回答**　Uvicorn 接收网络请求并运行 ASGI 应用，Starlette 提供路由和中间件，FastAPI 增加参数校验与接口描述。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[FastAPI 服务](https://fastapi.tiangolo.com/deployment/manually/)
- 开源实现　[FastAPI 路由](https://github.com/fastapi/fastapi/blob/master/fastapi/routing.py)
- 论文与评测　[FastAPI 路径测试](https://github.com/fastapi/fastapi/blob/master/tests/test_path.py)（测试选读）检查路径参数的匹配和校验。
- 国内开发实践　[FastAPI 中文异步实践](https://github.com/fastapi/fastapi/blob/master/docs/zh/docs/async.md)

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

### 790　元组不可变，为什么其中的列表仍可修改？

**简单 · AI 参考回答**　元组固定的是元素引用，引用指向的列表仍可原地修改，但不能把这个位置换成另一个对象。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 数据模型](https://docs.python.org/3/reference/datamodel.html)
- 开源实现　[CPython type](https://github.com/python/cpython/blob/main/Objects/typeobject.c)
- 论文与评测　[CPython 对象测试](https://github.com/python/cpython/blob/main/Lib/test/test_descr.py)（测试选读）检查特殊方法、容器与继承语义。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[佰聆数据 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bailing-data-ai-application-2929886/)

### 814　带参数装饰器为什么通常多一层函数？

**简单 · AI 参考回答**　外层接收配置并返回装饰器，中层接收被装饰函数，内层包装实际调用。无参数时省掉配置层。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python functools](https://docs.python.org/3/library/functools.html)
- 开源实现　[CPython functools](https://github.com/python/cpython/blob/main/Lib/functools.py)
- 论文与评测　[Python 装饰器测试](https://github.com/python/cpython/blob/main/Lib/test/test_decorators.py)（测试选读）验证参数与装饰顺序。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

<a name="medium"></a>

## 中等 · 5 题

### 471　FastAPI 的异步接口如何处理并发？

**中等 · AI 参考回答**　协程在等待异步 I/O 时交还事件循环。同步阻塞操作要移出循环，CPU 密集任务可用进程。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[FastAPI async](https://fastapi.tiangolo.com/async/)
- 开源实现　[FastAPI 路由](https://github.com/fastapi/fastapi/blob/master/fastapi/routing.py)
- 论文与评测　[Python asyncio 测试](https://github.com/python/cpython/blob/main/Lib/test/test_asyncio/test_tasks.py)（测试选读）检查任务并发、等待与取消。
- 国内开发实践　[FastAPI 中文异步实践](https://github.com/fastapi/fastapi/blob/master/docs/zh/docs/async.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

### 472　Python 类中 __new__、__init__ 与 super() 有什么关系？

**中等 · AI 参考回答**　__new__ 创建实例，__init__ 初始化实例，super() 依方法解析顺序委托下一个实现。只有返回所请求类的实例或其子类实例，常规构造流程才继续调用初始化方法。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 数据模型](https://docs.python.org/3/reference/datamodel.html)
- 开源实现　[CPython type](https://github.com/python/cpython/blob/main/Objects/typeobject.c)
- 论文与评测　[CPython 对象测试](https://github.com/python/cpython/blob/main/Lib/test/test_descr.py)（测试选读）检查特殊方法、容器与继承语义。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

### 813　如何用 Python 装饰器记录工具耗时并透传参数？

**中等 · AI 参考回答**　包装函数接收 *args 和 **kwargs，调用原函数并返回结果，在 finally 记录耗时，用 wraps 保留元信息。异步工具要在包装器里 await 实际调用，才能量到执行时间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python functools](https://docs.python.org/3/library/functools.html)
- 开源实现　[CPython functools](https://github.com/python/cpython/blob/main/Lib/functools.py)
- 论文与评测　[Python 装饰器测试](https://github.com/python/cpython/blob/main/Lib/test/test_decorators.py)（测试选读）验证参数与装饰顺序。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[恒生电子 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hengsheng-electronics-ai-agent-940029270502424576/)

### 878　FastAPI 请求 URL 如何匹配到处理函数？

**中等 · AI 参考回答**　底层 Starlette 按顺序匹配路径模式和请求方法，提取参数后交给 FastAPI 做依赖解析与校验。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[FastAPI 路径](https://fastapi.tiangolo.com/tutorial/path-params/)
- 开源实现　[FastAPI 路由](https://github.com/fastapi/fastapi/blob/master/fastapi/routing.py)
- 论文与评测　[FastAPI 路径测试](https://github.com/fastapi/fastapi/blob/master/tests/test_path.py)（测试选读）检查路径参数的匹配和校验。
- 国内开发实践　[FastAPI 中文路径匹配](https://fastapi.tiangolo.com/zh/tutorial/path-params/)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

### 879　Python 与 Java 多线程执行计算任务有何差异？

**中等 · AI 参考回答**　启用 GIL 的 CPython 同一解释器通常只能由一个线程执行 Python 字节码，Java 线程可在多核并行执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python threading](https://docs.python.org/3/library/threading.html)
- 开源实现　[CPython GIL](https://github.com/python/cpython/blob/main/Python/ceval_gil.c)
- 论文与评测　[CPython 线程测试](https://github.com/python/cpython/blob/main/Lib/test/test_threading.py)（测试选读）并发正确性仍需与性能分开测量。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)
