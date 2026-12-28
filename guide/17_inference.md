# 推理与性能优化 · 15 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 5 题](#easy) → [中等 · 4 题](#medium) → [困难 · 6 题](#hard)

<a name="easy"></a>

## 简单 · 5 题

### 446　KV Cache 加速了推理的哪一步？

**简单 · AI 参考回答**　**KV Cache 主要加速逐词元解码，让模型复用前缀已经算好的键和值。**

缓存已有词元各层的键和值，自回归解码时复用历史计算。代价是缓存显存随序列增长。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF KV Cache](https://huggingface.co/docs/transformers/en/kv_cache)
- 开源实现　[HF Cache](https://github.com/huggingface/transformers/blob/main/src/transformers/cache_utils.py)
- 论文与评测　[PagedAttention](https://arxiv.org/abs/2309.06180)（摘要）动态管理 KV 内存以改善推理吞吐。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 544　向量化前后怎样估算存储膨胀？

**简单 · AI 参考回答**　用块数乘维度和每维字节数估计原始向量，再加图索引、原文、元数据与副本，最后用实测校准。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Milvus · 向量距离和相似度](https://milvus.io/docs/metric.md)
- 开源实现　[Faiss · IndexIVF 探测列表选择](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.cpp)
- 论文与评测　[Faiss 论文 · 向量检索取舍](https://arxiv.org/html/2401.08281v1)（正文选读）研究比较向量搜索的速度、内存与准确性，不能据此直接选定线上数据库。
- 国内开发实践　[Zilliz VectorDBBench · 负载、召回与延迟口径](https://github.com/zilliztech/VectorDBBench/blob/main/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

### 651　多轮对话如何提高提示前缀缓存命中率？

**简单 · AI 参考回答**　把稳定指令和工具定义放前面，动态时间与用户输入后置。根据供应商缓存计量和延迟确认收益。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 提示缓存](https://developers.openai.com/api/docs/guides/prompt-caching/)
- 开源实现　[vLLM 缓存块](https://github.com/vllm-project/vllm/blob/main/vllm/v1/core/kv_cache_manager.py)
- 论文与评测　[PagedAttention](https://arxiv.org/abs/2309.06180)（摘要）动态管理 KV 内存以改善推理吞吐。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 676　4B 参数模型推理需要多少显存？

**简单 · AI 参考回答**　仅权重按 FP16 约 8GB、INT8 约 4GB。实际还需缓存、激活、量化参数和运行时工作区。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[vLLM 量化](https://docs.vllm.ai/en/latest/features/quantization/)
- 开源实现　[HF 四位量化](https://github.com/huggingface/transformers/blob/main/src/transformers/quantizers/quantizer_bnb_4bit.py)
- 论文与评测　[QLoRA](https://arxiv.org/abs/2305.14314)（摘要）在量化基座上训练适配器，内存收益需按精度核算。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 726　每次少用 3800 个 token，如何估算年收益？

**简单 · AI 参考回答**　年节省先算 3800 × 年调用量 × 每百万输入词元单价 ÷ 100 万。若省掉的是缓存命中部分，应改用缓存价，再扣除压缩、额外重试和输出长度变化带来的成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[tiktoken 编码](https://github.com/openai/tiktoken/blob/main/tiktoken/core.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

<a name="medium"></a>

## 中等 · 4 题

### 099　如何优化 AI 使用成本，怎么衡量实际收益？

**中等 · AI 参考回答**　按成功任务统计模型、工具和重试成本。对高消耗环节做缓存、裁剪或模型分流，用同一批任务对比成本、时延和成功率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Anthropic · 智能体评测、轨迹和判分器](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 开源实现　[OpenAI Agents SDK · 工具和模型调用跨度](https://github.com/openai/openai-agents-python/blob/main/src/agents/tracing/span_data.py)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[扣子 Coze Loop · 评测集、实验和可观测性](https://github.com/coze-dev/cozeloop/blob/main/README.md)

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

### 565　Ollama 和 llama.cpp 的性能怎样公平比较？

**中等 · AI 参考回答**　前者提供模型管理与服务，后者是推理引擎。对齐模型文件、量化、硬件卸载和批量，再测首字与吞吐。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[llama.cpp 基准](https://github.com/ggml-org/llama.cpp/blob/master/tools/llama-bench/README.md)
- 开源实现　[llama-bench](https://github.com/ggml-org/llama.cpp/blob/master/tools/llama-bench/llama-bench.cpp)
- 论文与评测　[AI Agents That Matter · 费用、效果与评测设计](https://arxiv.org/html/2407.01502v1)（正文选读）研究指出只比准确率会遗漏成本、重复尝试与评测配置的影响。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

### 650　不同供应商对结构化输出支持不同，九个字段只返回八个怎么办？

**中等 · AI 参考回答**　适配层声明支持能力，统一校验必填项。缺项只做有限修复，无法补证据时显式失败。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 结构化输出](https://developers.openai.com/api/docs/guides/structured-outputs/)
- 开源实现　[OpenAI 解析](https://github.com/openai/openai-python/blob/main/src/openai/lib/_parsing/_completions.py)
- 论文与评测　[CheckList · 行为测试矩阵](https://arxiv.org/html/2005.04118v1)（正文选读）CheckList 包含最低功能、不变性和定向变化测试。
- 国内开发实践　[Qwen-Agent · 多轮、并行与工具接口](https://github.com/QwenLM/Qwen-Agent/blob/main/README_CN.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 678　模型剪枝和量化分别节省什么？

**中等 · AI 参考回答**　剪枝移除部分权重或结构，量化降低数字表示精度。实际加速取决于硬件与内核支持。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[vLLM 量化](https://docs.vllm.ai/en/latest/features/quantization/)
- 开源实现　[HF 四位量化](https://github.com/huggingface/transformers/blob/main/src/transformers/quantizers/quantizer_bnb_4bit.py)
- 论文与评测　[QLoRA](https://arxiv.org/abs/2305.14314)（摘要）在量化基座上训练适配器，内存收益需按精度核算。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

<a name="hard"></a>

## 困难 · 6 题

### 604　KV Cache 显存怎么估算？

**困难 · AI 参考回答**　常规架构按 2 × 层数 × 在缓存中的 token 总数 × KV 头数 × 头维 × 每元素字节估算，另计分配开销。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF KV Cache](https://huggingface.co/docs/transformers/en/kv_cache)
- 开源实现　[HF Cache](https://github.com/huggingface/transformers/blob/main/src/transformers/cache_utils.py)
- 论文与评测　[PagedAttention](https://arxiv.org/abs/2309.06180)（摘要）动态管理 KV 内存以改善推理吞吐。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

### 656　统一模型接口的降级触发条件怎么定？

**困难 · AI 参考回答**　以错误类型、滚动失败率与剩余时限触发。预先核对备用模型的工具能力和合规范围。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[AWS Builders’ Library · 超时、重试和退避](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- 开源实现　[LangGraph · run_with_retry](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/pregel/_retry.py)
- 论文与评测　[RouteLLM · 质量与费用之间的路由选择](https://arxiv.org/html/2406.18665v1)（正文选读）论文按质量与费用选择强弱模型，业务意图分类仍需自己的标注集。
- 国内开发实践　[魔搭 EvalScope · 自定义评测、沙箱和性能测试](https://github.com/modelscope/evalscope/blob/main/README_zh.md)

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

### 677　输入长度翻倍，首个 token 延迟一定翻倍吗？

**困难 · AI 参考回答**　不一定。预填充包括线性和注意力计算，还受缓存命中、排队和硬件利用率影响。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF KV Cache](https://huggingface.co/docs/transformers/en/kv_cache)
- 开源实现　[HF Cache](https://github.com/huggingface/transformers/blob/main/src/transformers/cache_utils.py)
- 论文与评测　[PagedAttention](https://arxiv.org/abs/2309.06180)（摘要）动态管理 KV 内存以改善推理吞吐。
- 国内开发实践　[DeepSeek V3](https://github.com/deepseek-ai/DeepSeek-V3/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 864　稀疏注意力通过什么方式降低长序列开销？

**困难 · AI 参考回答**　限制每个位置只关注局部窗口、全局标记或选定块，减少参与计算的配对，代价是可能漏掉远程依赖。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Longformer](https://huggingface.co/docs/transformers/en/model_doc/longformer)
- 开源实现　[Longformer](https://github.com/huggingface/transformers/blob/main/src/transformers/models/longformer/modeling_longformer.py)
- 论文与评测　[Longformer](https://arxiv.org/abs/2004.05150)（摘要）局部窗口结合少量全局注意力。
- 国内开发实践　[动手学深度学习 多头注意力](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_attention-mechanisms/multihead-attention.md)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

### 905　端侧算力有限，怎样挑选座舱模型？

**困难 · AI 参考回答**　按设备内存、功耗和实时预算筛选候选，在持续运行和高温条件下测试量化模型的指令准确率与尾延迟。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[vLLM 量化](https://docs.vllm.ai/en/latest/features/quantization/)
- 开源实现　[HF 四位量化](https://github.com/huggingface/transformers/blob/main/src/transformers/quantizers/quantizer_bnb_4bit.py)
- 论文与评测　[QLoRA](https://arxiv.org/abs/2305.14314)（摘要）在量化基座上训练适配器，内存收益需按精度核算。
- 国内开发实践　[LLaMA Factory 训练实践](https://github.com/hiyouga/LlamaFactory/blob/main/README_zh.md)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 992　Rollout 使用 GPU 生成，为何利用率仍可能很低？

**困难 · AI 参考回答**　解码受显存带宽约束，轨迹长短不齐且工具等待造成空闲。可连续组批、异步调度并分离工具执行。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[verl Agent Loop](https://verl.readthedocs.io/en/latest/advance/agent_loop.html)
- 开源实现　[verl 轨迹采集](https://github.com/verl-project/verl/blob/main/verl/experimental/agent_loop/agent_loop.py)
- 论文与评测　[PagedAttention](https://arxiv.org/abs/2309.06180)（摘要）动态管理 KV 内存以改善推理吞吐。
- 国内开发实践　[字节与社区 verl](https://github.com/verl-project/verl/blob/main/README.md)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
