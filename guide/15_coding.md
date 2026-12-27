# 算法与手写题 · 51 题

[专题目录](README.md) · [面经来源](sources.md)

## 366　流式 JSON 遇到半包或粘包怎么解析？

**AI 参考回答**　按约定的帧协议增量解码，保留未完成尾部，循环取出完整消息。不能简单按右花括号切割。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-agent-first-round-931679347587444736/)

## 478　如何实现常数时间读写的 LRU 缓存？

**AI 参考回答**　哈希表定位节点，双向链表维护最近使用顺序。访问移到头部，超容量淘汰尾部。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 479　最长回文子串怎样用中心扩展求解？

**AI 参考回答**　枚举字符中心与字符间隙，向两边扩展并记录最长区间。时间 O(n²)，额外空间 O(1)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

## 480　如何按层输出二叉树节点？

**AI 参考回答**　队列先放根，每轮记录当前队列长度，恰好弹出这一层节点并将非空孩子入队。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-development-first-round-2927700/)

## 481　怎样找到普通二叉树中两个节点的最近公共祖先？

**AI 参考回答**　假设两节点均存在，后序递归查左右子树。当前命中目标直接返回，左右都非空则汇合于当前节点。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-backend-intern-group-information-system-first-round-00e3488329c041c5a5a357c14ce138b4/)

## 482　三数之和怎样避免重复答案？

**AI 参考回答**　排序后固定首项，另两项用双指针逼近目标。跳过重复首项和命中后的重复值，时间 O(n²)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 483　数组向右轮转 k 位如何原地完成？

**AI 参考回答**　非空时先将 k 对长度取模，反转整个数组，再分别反转前 k 项和其余部分。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-agent-first-round-2923332/)

## 484　怎样在线性时间求滑动窗口最大值？

**AI 参考回答**　用单调递减双端队列保存下标，移除过期队首和不优于新值的队尾，队首即最大值。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 485　含负数数组中和为 K 的连续子数组有几个？

**AI 参考回答**　维护前缀和频次，初始零和出现一次。每到前缀和 s，先累加 s−K 的次数，再登记 s。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-aigc-multimodal-agent-algorithm-second-round-2919150/)

## 486　滑动窗口改求第二大元素怎么办？

**AI 参考回答**　先明确重复值是否占名次。用带计数的有序映射维护窗口，更新后从最大键按规则取第二名。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-2945970/)

## 487　版本号如何按数值分段排序？

**AI 参考回答**　先约定纯数字点分规则，逐段去前导零后按长度再按字典序比较，缺段按零补齐。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-dev-intern-2950081/)

## 488　快速排序的复杂度和常见优化是什么？

**AI 参考回答**　按枢轴分区，平均 O(n log n)、最坏 O(n²)。随机选枢轴、重复值三路分区，小区间用插入排序。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[腾讯 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/tencent-wxg-agent-dev-intern-2950081/)

## 489　如何一次遍历删除链表倒数第 N 个节点？

**AI 参考回答**　引入哑节点，让快指针先走 N 步，再同步移动到快指针位于尾节点，慢指针跳过后继。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2929450/)

## 490　股票允许无限次交易时怎样求最大利润？

**AI 参考回答**　无手续费、不能同时持有多份时，累加所有相邻交易日的正价差。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

## 491　最多交易两次或任意 k 次时怎样做股票动态规划？

**AI 参考回答**　按交易次数保存持有与空仓收益，逐日依据上日状态更新买卖选择，时间 O(nk)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-round-2913828/)

## 492　如何把链表改排成首尾交替的顺序？

**AI 参考回答**　快慢指针找中点，断开并反转后半段，再交替合并两段，额外空间 O(1)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 493　怎样生成所有有效括号组合？

**AI 参考回答**　回溯维护左右括号数量。左括号未满可加左，右括号少于左时可加右，长度达 2n 时收集。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-ai-algorithm-first-second-round-2916318/)

## 494　嵌套 JSON 如何合并，深度超过一万层怎么办？

**AI 参考回答**　对象同键继续合并，数组拼接，类型冲突按约定覆盖或报错。用显式栈保存待处理节点避免递归溢出。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-first-round-939623386806751232/)

## 495　最长严格递增子序列的长度如何高效计算？

**AI 参考回答**　维护每个长度的最小末尾值。二分找到首个不小于新值的位置替换或追加，时间 O(n log n)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 496　需要输出具体最长递增子序列，怎样恢复？

**AI 参考回答**　记录各长度末尾元素的原下标及每个元素的前驱，从最长末尾反向追溯再翻转。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-dev-first-round-939625907017224192/)

## 497　怎样写一个并发上限为 2 的异步调度器？

**AI 参考回答**　两个异步工作循环共享任务队列，每个任务独立捕获错误并在 finally 释放名额，按原下标存结果。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-fullstack-958354620772855808/)

## 498　1GB 内存怎样从 10GB 文件查出目标字符串所在行号？

**AI 参考回答**　按块流式扫描并统计换行符，保留跨块匹配状态。单行可能很长时也不缓存整行。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 牛客 · 帖子](https://www.nowcoder.com/discuss/964154737593425920?sourceSSR=post)

## 499　二叉树最大宽度如何计入中间的空位？

**AI 参考回答**　按层给节点分配完全二叉树编号，宽度为末编号减首编号加一。每层减首编号降低溢出风险。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-multimodal-agent-rag-finetuning-964156857969385472/)

## 500　带 parent_id 的扁平列表怎样还原森林？

**AI 参考回答**　第一遍建 ID 到节点的映射，第二遍将节点挂到父节点或根列表。另行检查重复 ID、孤儿节点和环。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[DeepSeek · 牛客 · 帖子](https://www.nowcoder.com/discuss/960160839963545600?sourceSSR=post)

## 516　每次走 3、5、7 阶，走 7 后必须走 3，怎样统计方案？

**AI 参考回答**　按当前位置和上步是否为 7 做动态规划。从零阶非受限状态出发，受限时只转移 3，终点两状态求和。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-development-first-round-2927213/)

## 570　最长公共子序列如何做动态规划？

**AI 参考回答**　两个前缀末字符相同取左上角加一，否则取上方和左方最大值。边界为零，求长度可用滚动数组。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ecommerce-ai-agent-rag-965561258944503808/)

## 578　单调队列存下标比存值好在哪里？

**AI 参考回答**　下标能判断元素何时过期并区分重复值。只存值时需另外维护出现顺序或次数。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-ai-platform-rd-2949956/)

## 585　如何原地反转链表中的指定区间？

**AI 参考回答**　用哑节点找到区间前驱，固定区间原首节点，重复把它的下一节点移到区间最前面。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-ai-fullstack-first-2949892/)

## 611　多路排名做 RRF 时重复 ID 和并列怎么处理？

**AI 参考回答**　每路只计同一 ID 的最佳名次，跨路累加倒数得分，同分按稳定键排序。总条目 N、唯一项 U 时耗时 O(N+U log U)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-application-first-round-948634862812946432/)

## 613　怎样合并重叠区间？

**AI 参考回答**　按左端点排序，当前段与末段重叠就更新右端点，否则追加新区间。先约定相邻边界是否重叠。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里国际 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-international-ai-app-947565026150211584/)

## 633　两个递增数组如何原地合并到有预留空间的第一个数组？

**AI 参考回答**　从最后一个有效元素向前比较，把较大值写到末尾空位，最后补齐第二个数组的剩余项。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-development-second-round-946729562656772096/)

## 642　如何求最长无重复字符子串？

**AI 参考回答**　维护字符最后出现位置，右端扩展时将左端移到重复位置之后且不回退，逐步更新最大长度。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-agent-first-2945082/)

## 652　怎样不用递归完成二叉树中序遍历？

**AI 参考回答**　沿左孩子不断入栈，弹出节点并访问，再转向右子树，直到当前节点为空且栈空。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/chengdu-startup-agent-2937570/)

## 659　如何计算两个单词的编辑距离？

**AI 参考回答**　按前缀长度建表，边界为另一串长度。每格取删除、插入、替换三种代价的最小值，相同字符替换费为零。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-1120-2943094/)

## 663　怎样统计只按上下左右连通的岛屿数量？

**AI 参考回答**　扫描网格，每遇未访问陆地就计数并用队列遍历整片连通区域。标记后不再访问，总时间与格子数成正比。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[华为 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huawei-ai-application-2942999/)

## 706　电话号码对应的字母组合怎么枚举？

**AI 参考回答**　按数字位置回溯，每次选一个对应字母，到末尾输出路径。空输入单独返回空列表。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algorithm-intern-sep-952744636378882048/)

## 764　怎样在线性时间求最长有效括号子串？

**AI 参考回答**　栈底放最近无效边界，左括号入索引，右括号弹栈。空栈更新边界，否则用当前位置减栈顶。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

## 765　大矩阵统计岛屿数量时如何避免 DFS 栈溢出？

**AI 参考回答**　扫描到新陆地时计数，用显式栈或队列淹没连通区域，入队时标记，时间与格子数成正比。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-938174747332956160/)

## 782　怎样实时维护商品销量前十榜单？

**AI 参考回答**　用有序集合按商品累计销量，逆序取前十，订单事件先去重，退款以反向增量修正。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里淘天 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/taotian-ai-agent-interview-06-931372614759481344/)

## 787　怎样实现相同 key 串行、不同 key 并行的执行器？

**AI 参考回答**　每个键维护独立队列，同一键只允许一个消费者在共享线程池运行。队列变空时原子解除占用并检查新任务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/aliyun-ai-agent-algorithm-933731739082510336/)

## 793　单遍读工具日志，如何统计成功率并找出失败最多的工具？

**AI 参考回答**　哈希表按工具累计总数和失败数，遍历表求最大值及各自成功率。时间 O(n)，空间 O(工具数)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-938174888861253632/)

## 812　乘积最大子数组为什么要同时维护最大值和最小值？

**AI 参考回答**　负数会翻转大小关系。用当前数、它乘上一步最大值和最小值更新两端，同时维护全局最大值。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[滴滴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/didi-llm-algorithm-2935185/)

## 831　百万对 4096 维向量如何高效计算余弦相似度？

**AI 参考回答**　分批归一化再逐行点积，处理零向量。用向量化算子，避免生成百万乘百万的全量矩阵。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[影石 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/insta360-ai-agent-third-round-940356897104740352/)

## 838　链表可能有环，反转前怎样处理？

**AI 参考回答**　先用快慢指针判环，按题意拒绝或定位入口并断开环尾，再用三个指针迭代反转。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 839　每 k 个节点一组反转链表怎样保留不足一组的尾部？

**AI 参考回答**　先探测第 k 个节点，凑齐才反转半开区间，再接回前一组尾部和后继。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 840　十亿节点无法装入内存，如何反转链表？

**AI 参考回答**　若节点可随机访问，逐个读取并改写下一节点地址。顺序文件可分块落盘，再按逆块序倒序输出。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-first-round-939624758226833408/)

## 843　怎样求最接近目标值的三数之和？

**AI 参考回答**　排序后固定一个数，其余区间双指针按和的大小移动，持续更新最小差值，时间 O(n²)。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-ai-application-second-round-944286343738257408/)

## 865　只有均匀 rand7，如何得到均匀 rand10？

**AI 参考回答**　两次独立采样构成 1 到 49 的均匀整数，拒绝大于 40 的值，其余减一模十再加一。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 866　怎样用内置排序验证手写冒泡排序？

**AI 参考回答**　复制输入作为对照，相邻逆序就交换，每轮缩短右边界。对空数组、重复值和逆序样本断言结果相同。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 880　支持泛型与过期时间的 LRU 要怎么改？

**AI 参考回答**　节点保存键、值和过期时间，读取时惰性删除，写入时更新期限。若需主动回收可另加最小堆。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[拼多多 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/pdd-ai-agent-dev-third-round-939625464342003712/)

## 929　100 元分给 10 人且每人不超过 90 元，如何随机分配？

**AI 参考回答**　按分计算，每轮下界为剩余金额减其余人容量且至少一分，上界为九千分与预留其余人最低额后的较小值。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[阿里云 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-cloud-ai-application-first-round-2913841/)
