# 多模态应用 · 44 题

[专题目录](README.md) · [面经来源](sources.md)

## 152　怎样用一句话找视频中的对应画面？

**AI 参考回答**　把文本和帧映射到对齐的跨模态空间，先找相似帧，再用连续片段验证动作。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 153　有音视频联合嵌入后还保留字幕检索吗？

**AI 参考回答**　保留。人名、型号和原话可精确匹配，视觉信息则补足无对白动作。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 154　视频滑窗的长度和步长各控制什么？

**AI 参考回答**　长度决定每段能覆盖多少语境，步长决定重叠程度、边界命中率和计算量。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 155　如何用时间 IoU 判断视频定位效果？

**AI 参考回答**　预测区间和标注区间的交集时长除以并集时长。越接近 1，定位越准。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 156　怎样用时间 NMS 过滤重复视频候选？

**AI 参考回答**　按相关度取最高分，抑制和它时间重叠过高的窗口，重复直到选够片段。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 157　能将不同片段里的说法和动作拼成同一次演示吗？

**AI 参考回答**　先核对时间连续性、对象和事件身份。只能分别证明时应分开引用。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 158　如何限定模型只能选择已召回的片段 ID？

**AI 参考回答**　把候选 ID 构造成枚举，在解码时屏蔽无法形成合法值的词元，输出后再核验。

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

## 176　手写体和印刷体如何分别处理？

**AI 参考回答**　先区分版面与文字类型，选择相应 OCR 模型，低置信度字段保留原图并人工核验。

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

## 190　BLIP-2 如何连接视觉编码器和语言模型？

**AI 参考回答**　用可训练的 Q-Former 从冻结的视觉特征提取少量查询表示，再投影到语言模型输入空间。

[SHEIN · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shein-agent-qiuzhao-2913432/)

## 224　如何让漫剧人物和画风跨镜头保持一致？

**AI 参考回答**　建立角色参考图和风格规范，沿用一致的生成配置，按镜头核验身份特征与色调。

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

## 365　文档中的图片如何入库以便后续检索？

**AI 参考回答**　提取图片、位置与上下文，按需求做 OCR、图像描述或视觉嵌入。检索项关联原图和版本。

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/thunisoft-agent-development-second-round-2934596/)

## 556　视频生成管线如何减少无效重算？

**AI 参考回答**　先低成本验证脚本和分镜，按依赖并行生成独立素材。修改镜头后只重算依赖它的下游片段。

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

## 596　金融文档 OCR 怎么选型？

**AI 参考回答**　按扫描质量与表格复杂度分层，重点评估金额、负号、小数点和表头对应关系，不能只看字符正确率。

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

## 671　实时语音对话被用户插话时如何停止旧回答？

**AI 参考回答**　识别新语音后中止旧生成与合成，清空待播队列，以轮次 ID 丢弃迟到音频，保留已播放进度。

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

## 696　AI 素材生成项目如何提高交付成功率？

**AI 参考回答**　先校验输入和模板，按任务阶段检测无效产物，仅重做失败步骤，统计最终可用素材比例。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 697　视频生成提示词怎样表达时间变化？

**AI 参考回答**　分镜写明主体、起止状态、动作顺序与镜头运动，保持角色描述一致并限制单镜头复杂度。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 698　图像模型与语言模型在产品验收上有什么不同？

**AI 参考回答**　图像侧更关注构图、局部缺陷与跨图一致性，文本侧更关注事实和结构。都应以用户任务验收。

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

## 703　为什么票据识别可能格式完全正确，金额却错了？

**AI 参考回答**　版面相邻字段容易错配，小数点也可能丢失。核查字段坐标、币种、税额及合计关系。

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

## 785　多模态早融合、中融合、晚融合怎样取舍？

**AI 参考回答**　早融合便于细粒度交互，中融合让专用编码器先提特征，晚融合适合独立模型合并决策。

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-ai-agent-938917486311825408/)

## 786　视觉模型扩展成视觉语言模型要加哪些模块？

**AI 参考回答**　接入语言模型和视觉到语言的投影或交叉注意力模块，设计图文位置表示，再做对齐训练。

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-ai-agent-938917486311825408/)

## 797　视觉 token 压缩如何保住票据里的关键小字？

**AI 参考回答**　按文本密度和字段重要性分配预算，对金额、编号等区域保留高分辨率，用逐字段准确率验收。

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

## 824　文档中的流程图经视觉模型识别后怎样接入 RAG？

**AI 参考回答**　提取节点、连线方向和分支条件，生成路径描述供检索，保留原图坐标用于复核。

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-lingyang-ai-app-2934421/)

## 861　视觉语言模型为什么会描述图里不存在的对象？

**AI 参考回答**　语言先验可能压过视觉证据，低分辨率或漏帧也会遗失信息。用目标定位和反例训练验证改进。

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

## 899　PDF 里的公式和插图如何保留检索能力？

**AI 参考回答**　公式转为可检索表达式，插图生成带上下文的说明，二者关联页码、原始裁图和周围段落。

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-company-ai-agent-application-2923282/)

## 904　车载助手如何在噪声环境中支持用户插话？

**AI 参考回答**　结合回声消除、波束成形和语音活动检测，检测真实插话后暂停播报，保留已确认的对话槽位。

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

## 919　怎样验证一分钟片段加五分钟视频块的设计？

**AI 参考回答**　对比不同粒度和单一粒度，在短事件和跨段问题上分别测时间定位、问答准确率与处理成本。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

## 920　没有语音的长视频如何检索关键事件？

**AI 参考回答**　按镜头变化抽帧，补充 OCR、视觉描述和环境音事件，保留时间轴，用无语音样本单独评测。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

## 921　VideoContext 与单条 VideoSegment 应该保存什么？

**AI 参考回答**　全局保存视频标识、时长与片段索引，片段记录起止时间、帧引用、转写、屏幕文字和特征。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

## 922　为什么视频块摘要不能直接充当最终证据？

**AI 参考回答**　摘要会遗漏时间、主体和细节，可先用它定位候选，再回取原帧或带时间戳的转写支撑结论。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

## 923　怎样区分视频里没答案、解析漏掉和检索失败？

**AI 参考回答**　核查标注时间段的原片，依次比对抽帧、转写、入库片段和候选排名，定位证据消失的环节。

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

## 940　图文问答中图像特征怎样参与语言生成？

**AI 参考回答**　视觉编码器提取图像 token，经投影对齐语言模型维度，与文本共同参与注意力计算，生成时据此选择相关区域。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-llm-algorithm-first-second-round-2914986/)

## 941　Qwen 系列如何改进多模态位置编码的频率分配？

**AI 参考回答**　MRoPE 分别编码时间、高度与宽度，后续交错设计将各轴分布到不同频段，减轻某一轴集中使用特定频率的问题。

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-llm-algorithm-first-second-round-2914986/)

## 952　视频生成管线怎样避免音画不同步或字幕缺失？

**AI 参考回答**　统一时间基和帧率，核对音视频时长、字幕时间区间与转写覆盖，对异常片段抽帧复查。

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

## 954　普通一维 RoPE 直接用于视频 patch 有什么局限？

**AI 参考回答**　按帧和空间顺序展平后，序列距离混合了时间与空间，无法直接区分跨帧同位置和同帧邻近区域。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

## 955　垂直领域任务为什么仍可能选择通用视觉语言模型？

**AI 参考回答**　比较领域标注量、跨场景泛化和部署成本。若通用模型基础感知更好，可用领域样本补齐任务规则。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

## 956　视觉定位输出点坐标还是边界框，怎样取舍？

**AI 参考回答**　点击或分割提示只需可靠的内部点，目标范围、重叠判断和裁剪则更适合边界框。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

## 957　SAM 2 怎样把单帧分割扩展到视频跟踪？

**AI 参考回答**　将提示和当前帧特征与历史记忆结合，解码目标掩码，再把选定帧的结果编码回记忆供后续使用。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

## 962　MP4 中 moov 保存哪些播放所需的信息？

**AI 参考回答**　包含影片时长、时间基和音视频轨道信息，常规非分片文件还通过采样表定位媒体数据。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

## 963　AAC 与 Opus 用在语音交互时怎样取舍？

**AI 参考回答**　Opus 支持短帧和灵活码率，适合实时通话。AAC 在文件分发和既有硬件播放链路中兼容性好。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

## 964　从 MP4 文件到扬声器，音频要经过哪些步骤？

**AI 参考回答**　解复用选取音轨，解码为 PCM，再做重采样、声道与格式转换，按时间戳缓冲播放。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

## 965　FFmpeg 的 AVPacket 与 AVStream 分别表示什么？

**AI 参考回答**　AVStream 描述整条媒体流及时间基等信息，AVPacket 保存一次读取的压缩数据和所属流索引等。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

## 966　H.264 中 IDR 帧和普通 I 帧有什么区别？

**AI 参考回答**　两者自身都可帧内解码，IDR 还切断后续帧对更早参考帧的依赖，更适合作为随机接入点。

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

## 981　如何判断视频高光是否符合用户真正关注的内容？

**AI 参考回答**　把偏好或查询与候选片段匹配，结合事件强度排序。按用户标注的时间区间评估命中和边界重合度。

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-game-ai-agent-qiuzhao-931516614325854208/)

## 1000　视觉智能客服从接收图片到给出建议怎样设计？

**AI 参考回答**　先检测图片质量并遮蔽个人信息，提取设备型号、报错与可见现象，检索对应手册，证据不足时请求补拍。

[杭州微链 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/weilian-ai-application-development-2915481/)
