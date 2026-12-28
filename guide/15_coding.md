# 算法与手写题 · 51 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 10 题](#easy) → [中等 · 30 题](#medium) → [困难 · 11 题](#hard)

<a name="easy"></a>

## 简单 · 10 题

### 480　如何按层输出二叉树节点？

**简单 · AI 参考回答**　**用队列做广度优先遍历，每轮只处理该轮开始时已经在队列里的节点。**

队列先放根，每轮记录当前队列长度，恰好弹出这一层节点并将非空孩子入队。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[二叉树遍历](https://github.com/TheAlgorithms/Python/blob/master/data_structures/binary_tree/binary_tree_traversals.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 树遍历](https://www.hello-algo.com/chapter_tree/binary_tree_traversal/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

### 483　数组向右轮转 k 位如何原地完成？

**简单 · AI 参考回答**　**对非空数组把轮转量归一化后，依次反转整个数组、前 k 项和剩余部分即可。**

非空时先将 k 对长度取模，反转整个数组，再分别反转前 k 项和其余部分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 数组](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html)
- 开源实现　[JDK 数组算法](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/Arrays.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 数组](https://www.hello-algo.com/chapter_array_and_linkedlist/array/)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

### 487　版本号如何按数值分段排序？

**简单 · AI 参考回答**　**纯数字版本号要逐段按数值比较，第一处不同的段决定顺序。**

先约定纯数字点分规则，逐段去前导零后按长度再按字典序比较，缺段按零补齐。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 排序](https://docs.python.org/3/howto/sorting.html)
- 开源实现　[Python 排序](https://github.com/python/cpython/blob/main/Objects/listobject.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 快排](https://www.hello-algo.com/chapter_sorting/quick_sort/)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-dev-intern-2950081/)

### 490　股票允许无限次交易时怎样求最大利润？

**简单 · AI 参考回答**　**在只能持有一股、无手续费和冷冻期的条件下，把所有相邻交易日的正价差相加即可。**

无手续费、无冷冻期且最多持有一份时，累加所有相邻日的正价差。连续上涨中拆成多次交易和低买高卖的收益相同，下跌段可以空仓跳过。加入手续费后这种拆分可能多付成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 组合](https://docs.python.org/3/library/itertools.html#itertools.combinations)
- 开源实现　[Python 迭代器](https://github.com/python/cpython/blob/main/Modules/itertoolsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 动态规划](https://www.hello-algo.com/chapter_dynamic_programming/intro_to_dynamic_programming/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

### 500　带 parent_id 的扁平列表怎样还原森林？

**简单 · AI 参考回答**　**先按 ID 建立节点表，再按 parent_id 把节点挂到父节点下，就不依赖输入顺序。**

第一遍建 ID 到节点的映射，第二遍将节点挂到父节点或根列表。另行检查重复 ID、孤儿节点和环。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 拓扑排序](https://docs.python.org/3/library/graphlib.html)
- 开源实现　[Python 拓扑排序](https://github.com/python/cpython/blob/main/Lib/graphlib.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 树遍历](https://www.hello-algo.com/chapter_tree/binary_tree_traversal/)

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

### 633　两个递增数组如何原地合并到有预留空间的第一个数组？

**简单 · AI 参考回答**　从最后一个有效元素向前比较，把较大值写到末尾空位，最后补齐第二个数组的剩余项。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 数组](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html)
- 开源实现　[JDK 数组算法](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/Arrays.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 数组](https://www.hello-algo.com/chapter_array_and_linkedlist/array/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-second-round-946729562656772096/)

### 652　怎样不用递归完成二叉树中序遍历？

**简单 · AI 参考回答**　沿左孩子不断入栈，弹出节点并访问，再转向右子树，直到当前节点为空且栈空。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[二叉树遍历](https://github.com/TheAlgorithms/Python/blob/master/data_structures/binary_tree/binary_tree_traversals.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 树遍历](https://www.hello-algo.com/chapter_tree/binary_tree_traversal/)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

### 706　电话号码对应的字母组合怎么枚举？

**简单 · AI 参考回答**　按数字位置回溯，每次选一个对应字母，到末尾输出路径。空输入单独返回空列表。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 笛卡尔积](https://docs.python.org/3/library/itertools.html#itertools.product)
- 开源实现　[Python 迭代器](https://github.com/python/cpython/blob/main/Modules/itertoolsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 回溯](https://www.hello-algo.com/chapter_backtracking/backtracking_algorithm/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

### 793　单遍读工具日志，如何统计成功率并找出失败最多的工具？

**简单 · AI 参考回答**　哈希表按工具累计总数和失败数，遍历表求最大值及各自成功率。时间 O(n)，空间 O(工具数)。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
- 开源实现　[Python deque](https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 哈希](https://www.hello-algo.com/chapter_hashing/hash_map/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-938174888861253632/)

### 866　怎样用内置排序验证手写冒泡排序？

**简单 · AI 参考回答**　复制输入作为对照，相邻逆序就交换，每轮缩短右边界。对空数组、重复值和逆序样本断言结果相同。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 排序](https://docs.python.org/3/howto/sorting.html)
- 开源实现　[Python 排序](https://github.com/python/cpython/blob/main/Objects/listobject.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 快排](https://www.hello-algo.com/chapter_sorting/quick_sort/)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

<a name="medium"></a>

## 中等 · 30 题

### 366　流式 JSON 遇到半包或粘包怎么解析？

**中等 · AI 参考回答**　先明确分帧协议。以 NDJSON 为例，增量解码 UTF-8，遇到完整换行才解析一条，剩余部分留到下一块。限制单条长度，流结束仍有残片时按协议报错，不能按右花括号切分。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python JSON](https://docs.python.org/3/library/json.html)
- 开源实现　[CPython JSON](https://github.com/python/cpython/blob/main/Lib/json/decoder.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-agent-first-round-931679347587444736/)

### 478　如何实现常数时间读写的 LRU 缓存？

**中等 · AI 参考回答**　哈希表把键映射到双向链表节点，读命中或更新时把节点移到最近端，超容时删除另一端并同步移除映射。哈希表操作是平均 O(1)，别在链表里按值查找。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 访问顺序映射](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
- 开源实现　[JDK LRU](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/LinkedHashMap.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 479　最长回文子串怎样用中心扩展求解？

**中等 · AI 参考回答**　枚举字符中心与字符间隙，向两边扩展并记录最长区间。时间 O(n²)，额外空间 O(1)。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 字符串](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str)
- 开源实现　[回文](https://github.com/TheAlgorithms/Python/blob/master/strings/manacher.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[OI Wiki 回文](https://oi-wiki.org/string/manacher/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

### 481　怎样找到普通二叉树中两个节点的最近公共祖先？

**中等 · AI 参考回答**　两节点都存在时做后序递归。当前节点是目标就返回它，左右都有结果则返回当前节点，只有一侧有结果就向上传递。若目标可能缺失，还要统计是否找齐两者。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[二叉树遍历](https://github.com/TheAlgorithms/Python/blob/master/data_structures/binary_tree/binary_tree_traversals.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 树遍历](https://www.hello-algo.com/chapter_tree/binary_tree_traversal/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

### 482　三数之和怎样避免重复答案？

**中等 · AI 参考回答**　排序后固定首项，另两项用双指针逼近目标。跳过重复首项和命中后的重复值，时间 O(n²)。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 排序](https://docs.python.org/3/howto/sorting.html)
- 开源实现　[JDK 数组算法](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/Arrays.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 快排](https://www.hello-algo.com/chapter_sorting/quick_sort/)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

### 485　含负数数组中和为 K 的连续子数组有几个？

**中等 · AI 参考回答**　维护前缀和频次，初始零和出现一次。每到前缀和 s，先累加 s−K 的次数，再登记 s。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
- 开源实现　[Python deque](https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[OI Wiki 前缀和](https://oi-wiki.org/basic/prefix-sum/)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

### 488　快速排序的复杂度和常见优化是什么？

**中等 · AI 参考回答**　按枢轴分区，平均 O(n log n)、最坏 O(n²)。随机选枢轴、重复值三路分区，小区间用插入排序。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 排序](https://docs.python.org/3/howto/sorting.html)
- 开源实现　[快排](https://github.com/TheAlgorithms/Python/blob/master/sorts/quick_sort.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 快排](https://www.hello-algo.com/chapter_sorting/quick_sort/)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-dev-intern-2950081/)

### 489　如何一次遍历删除链表倒数第 N 个节点？

**中等 · AI 参考回答**　快慢指针都从哑节点出发，快指针先走 N 步，再同步前进直到快指针在尾节点。慢指针跳过后继即可删除，N 等于长度时也能删头。N 非正或超长时拒绝操作。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 链表](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)
- 开源实现　[JDK 双链表](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/LinkedList.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

### 492　如何把链表改排成首尾交替的顺序？

**中等 · AI 参考回答**　快慢指针找中点，断开并反转后半段，再交替合并两段，额外空间 O(1)。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 链表](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)
- 开源实现　[JDK 双链表](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/LinkedList.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 493　怎样生成所有有效括号组合？

**中等 · AI 参考回答**　回溯维护左右括号数量。左括号未满可加左，右括号少于左时可加右，长度达 2n 时收集。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 迭代](https://docs.python.org/3/library/itertools.html)
- 开源实现　[括号生成](https://github.com/TheAlgorithms/Python/blob/master/backtracking/generate_parentheses.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 回溯](https://www.hello-algo.com/chapter_backtracking/backtracking_algorithm/)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

### 495　最长严格递增子序列的长度如何高效计算？

**中等 · AI 参考回答**　维护每个长度的最小末尾值。二分找到首个不小于新值的位置替换或追加，时间 O(n log n)。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 二分](https://docs.python.org/3/library/bisect.html)
- 开源实现　[Python 二分](https://github.com/python/cpython/blob/main/Lib/bisect.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[OI Wiki 经典 DP](https://oi-wiki.org/dp/basic/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 497　怎样写一个并发上限为 2 的异步调度器？

**中等 · AI 参考回答**　两个异步工作循环共享任务队列，每个任务独立捕获错误并在 finally 释放名额，按原下标存结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[asyncio 并发](https://docs.python.org/3/library/asyncio-sync.html)
- 开源实现　[CPython asyncio 锁](https://github.com/python/cpython/blob/main/Lib/asyncio/locks.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

### 498　1GB 内存怎样从 10GB 文件查出目标字符串所在行号？

**中等 · AI 参考回答**　用增量解码器分块读取，保留跨块匹配状态，例如 KMP 当前匹配长度。遇换行更新行号并重置行内状态。同一行只报一次，超长行也不用整体装入内存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python IO](https://docs.python.org/3/library/io.html)
- 开源实现　[CPython 缓冲](https://github.com/python/cpython/blob/main/Modules/_io/bufferedio.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[OI Wiki KMP](https://oi-wiki.org/string/kmp/)

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964154737593425920?sourceSSR=post)

### 499　二叉树最大宽度如何计入中间的空位？

**中等 · AI 参考回答**　按层给节点分配完全二叉树编号，宽度为末编号减首编号加一。每层减首编号降低溢出风险。归一化不能消除真实跨度过大的风险，必要时用大整数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[二叉树遍历](https://github.com/TheAlgorithms/Python/blob/master/data_structures/binary_tree/binary_tree_traversals.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 树遍历](https://www.hello-algo.com/chapter_tree/binary_tree_traversal/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

### 570　最长公共子序列如何做动态规划？

**中等 · AI 参考回答**　两个前缀末字符相同取左上角加一，否则取上方和左方最大值。边界为零，求长度可用滚动数组。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 字符串](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str)
- 开源实现　[LCS](https://github.com/TheAlgorithms/Python/blob/master/dynamic_programming/longest_common_subsequence.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[OI Wiki 经典 DP](https://oi-wiki.org/dp/basic/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

### 578　单调队列存下标比存值好在哪里？

**中等 · AI 参考回答**　下标能判断元素何时过期并区分重复值。只存值时需另外维护出现顺序或次数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[Python deque](https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 双端队列](https://www.hello-algo.com/chapter_stack_and_queue/deque/)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

### 585　如何原地反转链表中的指定区间？

**中等 · AI 参考回答**　用哑节点找到区间前驱，固定区间原首节点，重复把它的下一节点移到区间最前面。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 链表](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)
- 开源实现　[JDK 双链表](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/LinkedList.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-ai-fullstack-first-2949892/)

### 611　多路排名做 RRF 时重复 ID 和并列怎么处理？

**中等 · AI 参考回答**　每路先按约定去重并确定并列规则，例如按稳定 ID 打破平局。从第 1 名开始，跨路对同一 ID 累加 1/(k+名次)。若保留原名次，每路只取最佳一次。总分相同再用稳定键排序。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Elastic · RRF 公式与 rank_constant](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)
- 开源实现　[LangChain v0.3 · EnsembleRetriever 并发与加权 RRF](https://github.com/langchain-ai/langchain/blob/v0.3/libs/langchain/langchain/retrievers/ensemble.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Milvus 工程示例 · 多向量检索与 RRFRanker](https://milvus.io/docs/zh/multi-vector-search.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-first-round-948634862812946432/)

### 613　怎样合并重叠区间？

**中等 · AI 参考回答**　按左端点排序，当前段与末段重叠就更新右端点，否则追加新区间。先约定相邻边界是否重叠。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 排序](https://docs.python.org/3/howto/sorting.html)
- 开源实现　[JDK 数组算法](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/Arrays.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 快排](https://www.hello-algo.com/chapter_sorting/quick_sort/)

[阿里国际 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-international-ai-app-947565026150211584/)

### 642　如何求最长无重复字符子串？

**中等 · AI 参考回答**　维护字符最后出现位置，右端扩展时将左端移到重复位置之后且不回退，逐步更新最大长度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html)
- 开源实现　[OpenJDK HashMap](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/HashMap.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 哈希](https://www.hello-algo.com/chapter_hashing/hash_map/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

### 659　如何计算两个单词的编辑距离？

**中等 · AI 参考回答**　按前缀长度建表，边界为另一串长度。每格取删除、插入、替换三种代价的最小值，相同字符替换费为零。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 字符串](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str)
- 开源实现　[编辑距离](https://github.com/TheAlgorithms/Python/blob/master/dynamic_programming/edit_distance.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 动态规划](https://www.hello-algo.com/chapter_dynamic_programming/intro_to_dynamic_programming/)

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-1120-2943094/)

### 663　怎样统计只按上下左右连通的岛屿数量？

**中等 · AI 参考回答**　扫描网格，每遇未访问陆地就计数并用队列遍历整片连通区域。标记后不再访问，总时间与格子数成正比。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[Python deque](https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 图遍历](https://www.hello-algo.com/chapter_graph/graph_traversal/)

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-2942999/)

### 765　大矩阵统计岛屿数量时如何避免 DFS 栈溢出？

**中等 · AI 参考回答**　扫描到新陆地时计数，用显式栈或队列淹没连通区域，入队时标记，时间与格子数成正比。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[Python deque](https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 图遍历](https://www.hello-algo.com/chapter_graph/graph_traversal/)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

### 782　怎样实时维护商品销量前十榜单？

**中等 · AI 参考回答**　用有序集合按商品累计销量，逆序取前十，订单事件先去重，退款以反向增量修正。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Redis 有序集合](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
- 开源实现　[Redis zset](https://github.com/redis/redis/blob/unstable/src/t_zset.c)
- 论文与评测　[Redis 有序集合测试](https://github.com/redis/redis/blob/unstable/tests/unit/type/zset.tcl)（测试选读）检查按分数筛选和排名。
- 国内开发实践　[JavaGuide Redis](https://github.com/Snailclimb/JavaGuide/blob/main/docs/database/redis/redis-questions-02.md)

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-interview-06-931372614759481344/)

### 812　乘积最大子数组为什么要同时维护最大值和最小值？

**中等 · AI 参考回答**　负数会翻转大小关系。用当前数、它乘上一步最大值和最小值更新两端，同时维护全局最大值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python math](https://docs.python.org/3/library/math.html)
- 开源实现　[乘积最大子数组](https://github.com/TheAlgorithms/Python/blob/master/dynamic_programming/max_product_subarray.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 动态规划](https://www.hello-algo.com/chapter_dynamic_programming/intro_to_dynamic_programming/)

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-llm-algorithm-2935185/)

### 831　百万对 4096 维向量如何高效计算余弦相似度？

**中等 · AI 参考回答**　每批只处理对应的向量对，按行计算点积并除以两行范数的乘积。预先约定零向量是跳过还是返回零。两组百万条 4096 维 FP32 数据合计约 32.8 GB，可分块读入，避免构造全量相似度矩阵。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Milvus · 向量距离和相似度](https://milvus.io/docs/metric.md)
- 开源实现　[Faiss · 向量范数、内积和距离内核](https://github.com/facebookresearch/faiss/blob/main/faiss/utils/distances.cpp)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Milvus 中文示例 · 归一化与内积](https://milvus.io/docs/zh/metric.md)

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

### 838　链表可能有环，反转前怎样处理？

**中等 · AI 参考回答**　先用快慢指针判环，按题意拒绝或定位入口并断开环尾，再用三个指针迭代反转。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 链表](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)
- 开源实现　[JDK 双链表](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/LinkedList.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

### 843　怎样求最接近目标值的三数之和？

**中等 · AI 参考回答**　排序后固定一个数，其余区间双指针按和的大小移动，持续更新最小差值，时间 O(n²)。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 排序](https://docs.python.org/3/howto/sorting.html)
- 开源实现　[JDK 数组算法](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/Arrays.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 快排](https://www.hello-algo.com/chapter_sorting/quick_sort/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-second-round-944286343738257408/)

### 865　只有均匀 rand7，如何得到均匀 rand10？

**中等 · AI 参考回答**　用两个独立的 rand7 构造 x=(a−1)×7+b，1 到 49 各等可能。超过 40 就重抽，否则返回 (x−1) mod 10 加 1。每个结果恰好对应四个等概率样本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 随机](https://docs.python.org/3/library/random.html)
- 开源实现　[CPython 随机](https://github.com/python/cpython/blob/main/Lib/random.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Doocs 拒绝采样](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0470.Implement%20Rand10()%20Using%20Rand7()/README.md)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

### 880　支持泛型与过期时间的 LRU 要怎么改？

**中等 · AI 参考回答**　节点保存键、值和过期时间，读取时惰性删除，写入时更新期限。若需主动回收可另加最小堆。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 访问顺序映射](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
- 开源实现　[JDK LRU](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/LinkedHashMap.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

<a name="hard"></a>

## 困难 · 11 题

### 484　怎样在线性时间求滑动窗口最大值？

**困难 · AI 参考回答**　用单调递减双端队列保存下标，移除过期队首和不优于新值的队尾，队首即最大值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python deque](https://docs.python.org/3/library/collections.html#collections.deque)
- 开源实现　[Python deque](https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 双端队列](https://www.hello-algo.com/chapter_stack_and_queue/deque/)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

### 486　滑动窗口改求第二大元素怎么办？

**困难 · AI 参考回答**　先问清窗口 [4,4,1] 的第二名是 4 还是 1。用有序映射维护各值的出现次数。允许重复排名且最大值出现至少两次时返回最大值，否则取次大键。缺少第二名时按约定返回空值。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK TreeMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html)
- 开源实现　[TreeMap](https://github.com/openjdk/jdk/blob/jdk-21+35/src/java.base/share/classes/java/util/TreeMap.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 哈希](https://www.hello-algo.com/chapter_hashing/hash_map/)

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

### 491　最多交易两次或任意 k 次时怎样做股票动态规划？

**困难 · AI 参考回答**　令 cash[j]、hold[j] 表示最多买入 j 次时空仓和持仓的最优收益。买入比较昨日 hold[j] 和 cash[j−1] 减今日价，卖出比较昨日 cash[j] 和 hold[j] 加今日价。初始空仓为零、持仓为负无穷。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 组合](https://docs.python.org/3/library/itertools.html#itertools.combinations)
- 开源实现　[Python 迭代器](https://github.com/python/cpython/blob/main/Modules/itertoolsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 动态规划](https://www.hello-algo.com/chapter_dynamic_programming/intro_to_dynamic_programming/)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

### 494　嵌套 JSON 如何合并，深度超过一万层怎么办？

**困难 · AI 参考回答**　先约定数组是替换还是拼接、类型冲突如何处理。用显式栈保存成对的对象和写入位置。若输入仍是文本，解析器可能先超过深度限制，需流式解析并限定深度、节点数和内存。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python JSON](https://docs.python.org/3/library/json.html)
- 开源实现　[CPython JSON](https://github.com/python/cpython/blob/main/Lib/json/decoder.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

### 496　需要输出具体最长递增子序列，怎样恢复？

**困难 · AI 参考回答**　记录各长度末尾元素的原下标及每个元素的前驱，从最长末尾反向追溯再翻转。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 二分](https://docs.python.org/3/library/bisect.html)
- 开源实现　[Python 二分](https://github.com/python/cpython/blob/main/Lib/bisect.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[OI Wiki 经典 DP](https://oi-wiki.org/dp/basic/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

### 516　每次走 3、5、7 阶，走 7 后必须走 3，怎样统计方案？

**困难 · AI 参考回答**　分两种状态计数。普通状态能走 3、5、7，走 7 后进入受限状态，只能走 3 回到普通状态。若 7 后必须实际补走 3，终点只算普通状态。若到顶即可停，两状态相加。目标为 7 时分别为 0 和 1。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 组合](https://docs.python.org/3/library/itertools.html#itertools.combinations)
- 开源实现　[Python 迭代器](https://github.com/python/cpython/blob/main/Modules/itertoolsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 动态规划](https://www.hello-algo.com/chapter_dynamic_programming/intro_to_dynamic_programming/)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-development-first-round-2927213/)

### 764　怎样在线性时间求最长有效括号子串？

**困难 · AI 参考回答**　栈底先放 −1。遇左括号压入下标，遇右括号先弹一次。栈空就把当前下标作为新边界，否则用当前下标减栈顶更新最长长度。例如 )()()) 的答案为 4。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 集合](https://docs.python.org/3/library/collections.html)
- 开源实现　[Python deque](https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 栈](https://www.hello-algo.com/chapter_stack_and_queue/stack/)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

### 787　怎样实现相同 key 串行、不同 key 并行的执行器？

**困难 · AI 参考回答**　每个键维护独立队列，同一键只允许一个消费者在共享线程池运行。队列变空时原子解除占用并检查新任务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[asyncio 并发](https://docs.python.org/3/library/asyncio-sync.html)
- 开源实现　[CPython asyncio 锁](https://github.com/python/cpython/blob/main/Lib/asyncio/locks.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Python 100 天](https://github.com/jackfrued/Python-100-Days/blob/master/README.md)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

### 839　每 k 个节点一组反转链表怎样保留不足一组的尾部？

**困难 · AI 参考回答**　从组前驱出发先探测第 k 个节点。找不到就原样保留剩余链表，找到了才保存下一组入口并反转本组，接回组前驱。原组头成为新的组尾。k 为 1 时直接返回。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 链表](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)
- 开源实现　[链表按组反转](https://github.com/TheAlgorithms/Python/blob/master/data_structures/linked_list/reverse_k_group.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

### 840　十亿节点无法装入内存，如何反转链表？

**困难 · AI 参考回答**　若节点能按地址访问，读出下一地址后原地反转指针，只保留常数个地址并记录新头。若只有顺序文件，先确认记录已按链序排列，再分块落盘逆序输出。物理顺序杂乱时需先建外部索引。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[JDK 链表](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)
- 开源实现　[JDK 双链表](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/LinkedList.java)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[Hello 算法 链表](https://www.hello-algo.com/chapter_array_and_linkedlist/linked_list/)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

### 929　100 元分给 10 人且每人不超过 90 元，如何随机分配？

**困难 · AI 参考回答**　若每人至少一分，且所有合法分法等概率，从 1 到 9999 中不放回均匀抽 9 个切点，加上 0、10000 排序取相邻差。有人超过 9000 分就整组重抽。若允许零元，可改用隔板法再拒绝超额结果。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Python 随机](https://docs.python.org/3/library/random.html)
- 开源实现　[CPython 随机](https://github.com/python/cpython/blob/main/Lib/random.py)
- 论文与评测　[本库算法样例与枚举对照](https://github.com/EmberRavager/agent-interview/blob/main/check_examples.py)（本地运行）可搜索题号定位样例。部分题只校验期望结果或边界条件，不证明复杂度、并发安全或完整实现正确。
- 国内开发实践　[OI Wiki 随机](https://oi-wiki.org/misc/random/)

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-cloud-ai-application-first-round-2913841/)
