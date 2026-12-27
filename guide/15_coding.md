# 算法与手写题 · 24 题

[专题目录](README.md) · [面经来源](sources.md)

## 366　流式 JSON 遇到半包或粘包怎么解析？

**AI 参考回答**　按约定的帧协议增量解码，保留未完成尾部，循环取出完整消息。不能简单按右花括号切割。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-agent-first-round-931679347587444736/)

## 478　如何实现常数时间读写的 LRU 缓存？

**AI 参考回答**　哈希表定位节点，双向链表维护最近使用顺序。访问移到头部，超容量淘汰尾部。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 479　最长回文子串怎样用中心扩展求解？

**AI 参考回答**　枚举字符中心与字符间隙，向两边扩展并记录最长区间。时间 O(n²)，额外空间 O(1)。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

## 480　如何按层输出二叉树节点？

**AI 参考回答**　队列先放根，每轮记录当前队列长度，恰好弹出这一层节点并将非空孩子入队。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 481　怎样找到普通二叉树中两个节点的最近公共祖先？

**AI 参考回答**　假设两节点均存在，后序递归查左右子树。当前命中目标直接返回，左右都非空则汇合于当前节点。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

## 482　三数之和怎样避免重复答案？

**AI 参考回答**　排序后固定首项，另两项用双指针逼近目标。跳过重复首项和命中后的重复值，时间 O(n²)。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 483　数组向右轮转 k 位如何原地完成？

**AI 参考回答**　非空时先将 k 对长度取模，反转整个数组，再分别反转前 k 项和其余部分。

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 484　怎样在线性时间求滑动窗口最大值？

**AI 参考回答**　用单调递减双端队列保存下标，移除过期队首和不优于新值的队尾，队首即最大值。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 485　含负数数组中和为 K 的连续子数组有几个？

**AI 参考回答**　维护前缀和频次，初始零和出现一次。每到前缀和 s，先累加 s−K 的次数，再登记 s。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 486　滑动窗口改求第二大元素怎么办？

**AI 参考回答**　先明确重复值是否占名次。用带计数的有序映射维护窗口，更新后从最大键按规则取第二名。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

## 487　版本号如何按数值分段排序？

**AI 参考回答**　先约定纯数字点分规则，逐段去前导零后按长度再按字典序比较，缺段按零补齐。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-dev-intern-2950081/)

## 488　快速排序的复杂度和常见优化是什么？

**AI 参考回答**　按枢轴分区，平均 O(n log n)、最坏 O(n²)。随机选枢轴、重复值三路分区，小区间用插入排序。

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-dev-intern-2950081/)

## 489　如何一次遍历删除链表倒数第 N 个节点？

**AI 参考回答**　引入哑节点，让快指针先走 N 步，再同步移动到快指针位于尾节点，慢指针跳过后继。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 490　股票允许无限次交易时怎样求最大利润？

**AI 参考回答**　无手续费、不能同时持有多份时，累加所有相邻交易日的正价差。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

## 491　最多交易两次或任意 k 次时怎样做股票动态规划？

**AI 参考回答**　按交易次数保存持有与空仓收益，逐日依据上日状态更新买卖选择，时间 O(nk)。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

## 492　如何把链表改排成首尾交替的顺序？

**AI 参考回答**　快慢指针找中点，断开并反转后半段，再交替合并两段，额外空间 O(1)。

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 493　怎样生成所有有效括号组合？

**AI 参考回答**　回溯维护左右括号数量。左括号未满可加左，右括号少于左时可加右，长度达 2n 时收集。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 494　嵌套 JSON 如何合并，深度超过一万层怎么办？

**AI 参考回答**　对象同键继续合并，数组拼接，类型冲突按约定覆盖或报错。用显式栈保存待处理节点避免递归溢出。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 495　最长严格递增子序列的长度如何高效计算？

**AI 参考回答**　维护每个长度的最小末尾值。二分找到首个不小于新值的位置替换或追加，时间 O(n log n)。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 496　需要输出具体最长递增子序列，怎样恢复？

**AI 参考回答**　记录各长度末尾元素的原下标及每个元素的前驱，从最长末尾反向追溯再翻转。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 497　怎样写一个并发上限为 2 的异步调度器？

**AI 参考回答**　两个异步工作循环共享任务队列，每个任务独立捕获错误并在 finally 释放名额，按原下标存结果。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 498　1GB 内存怎样从 10GB 文件查出目标字符串所在行号？

**AI 参考回答**　按块流式扫描并统计换行符，保留跨块匹配状态。单行可能很长时也不缓存整行。

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964154737593425920?sourceSSR=post)

## 499　二叉树最大宽度如何计入中间的空位？

**AI 参考回答**　按层给节点分配完全二叉树编号，宽度为末编号减首编号加一。每层减首编号降低溢出风险。

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 500　带 parent_id 的扁平列表怎样还原森林？

**AI 参考回答**　第一遍建 ID 到节点的映射，第二遍将节点挂到父节点或根列表。另行检查重复 ID、孤儿节点和环。

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)
