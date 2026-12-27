# 推理与性能优化 · 15 题

[专题目录](README.md) · [面经来源](sources.md)

## 099　如何优化 AI 使用成本，怎么衡量实际收益？

**AI 参考回答**　按成功任务统计模型、工具和重试成本。对高消耗环节做缓存、裁剪或模型分流，用同一批任务对比成本、时延和成功率。

[广州多家企业 · LINUX DO · 帖子](https://linux.do/t/topic/2365650)

## 446　KV Cache 加速了推理的哪一步？

**AI 参考回答**　缓存已有词元各层的键和值，自回归解码时复用历史计算。代价是缓存显存随序列增长。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 544　向量化前后怎样估算存储膨胀？

**AI 参考回答**　用块数乘维度和每维字节数估计原始向量，再加图索引、原文、元数据与副本，最后用实测校准。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-fliggy-ai-rd-2950091/)

## 565　Ollama 和 llama.cpp 的性能怎样公平比较？

**AI 参考回答**　前者提供模型管理与服务，后者是推理引擎。对齐模型文件、量化、硬件卸载和批量，再测首字与吞吐。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-app-dev-first-2948485/)

## 604　KV Cache 显存怎么估算？

**AI 参考回答**　常规架构按 2 × 层数 × 在缓存中的 token 总数 × KV 头数 × 头维 × 每元素字节估算，另计分配开销。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-949385383874195456/)

## 650　不同供应商对结构化输出支持不同，九个字段只返回八个怎么办？

**AI 参考回答**　适配层声明支持能力，统一校验必填项。缺项只做有限修复，无法补证据时显式失败。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 651　多轮对话如何提高提示前缀缓存命中率？

**AI 参考回答**　把稳定指令和工具定义放前面，动态时间与用户输入后置。根据供应商缓存计量和延迟确认收益。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 656　统一模型接口的降级触发条件怎么定？

**AI 参考回答**　以错误类型、滚动失败率与剩余时限触发。预先核对备用模型的工具能力和合规范围。

[大疆 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/dji-ai-fullstack-2944598/)

## 676　4B 参数模型推理需要多少显存？

**AI 参考回答**　仅权重按 FP16 约 8GB、INT8 约 4GB。实际还需缓存、激活、量化参数和运行时工作区。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 677　输入长度翻倍，首个 token 延迟一定翻倍吗？

**AI 参考回答**　不一定。预填充包括线性和注意力计算，还受缓存命中、排队和硬件利用率影响。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 678　模型剪枝和量化分别节省什么？

**AI 参考回答**　剪枝移除部分权重或结构，量化降低数字表示精度。实际加速取决于硬件与内核支持。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 726　每次少用 3800 个 token，如何估算年收益？

**AI 参考回答**　按千 token 计价时乘 3.8、实际单价和年调用量，区分缓存命中，再扣除训练及更新成本。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-ai-algorithm-first-round-948587502992977920/)

## 864　稀疏注意力通过什么方式降低长序列开销？

**AI 参考回答**　限制每个位置只关注局部窗口、全局标记或选定块，减少参与计算的配对，代价是可能漏掉远程依赖。

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 905　端侧算力有限，怎样挑选座舱模型？

**AI 参考回答**　按设备内存、功耗和实时预算筛选候选，在持续运行和高温条件下测试量化模型的指令准确率与尾延迟。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 992　Rollout 使用 GPU 生成，为何利用率仍可能很低？

**AI 参考回答**　解码受显存带宽约束，轨迹长短不齐且工具等待造成空闲。可连续组批、异步调度并分离工具执行。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pinduoduo-llm-algorithm-qiuzhao-1-930756208015704064/)
