# 多模态应用 · 44 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 14 题](#easy) → [中等 · 17 题](#medium) → [困难 · 13 题](#hard)

<a name="easy"></a>

## 简单 · 14 题

### 153　有音视频联合嵌入后还保留字幕检索吗？

**简单 · AI 参考回答**　**建议保留，专有名词和型号往往更适合做文本精确匹配。**

保留。例如某型号只在旁白中出现，字幕能精确命中，画面则能找出没有对白的操作步骤。把两路结果按时间轴对齐并去重，再检查字幕识别错误造成的漏召回。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[CLIP](https://arxiv.org/abs/2103.00020)（摘要）自然语言监督可用于跨模态匹配。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 154　视频滑窗的长度和步长各控制什么？

**简单 · AI 参考回答**　**窗长决定一次看多久，步长决定隔多久再看一次。**

窗长控制每段的语境，步长控制采样密度。例如 60 秒窗每 15 秒取一次，相邻窗口重叠 45 秒。较小步长减少跨边界漏检，也会增加索引量和重复候选，需对比召回率与成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 155　如何用时间 IoU 判断视频定位效果？

**简单 · AI 参考回答**　**时间 IoU 是预测区间与标注区间的重叠时长除以并集时长。**

先取两个时间段较晚的起点和较早的终点，差值小于零时交集计零。用交集时长除以两段总时长减交集。例如 0–6 秒与 2–8 秒重叠 4 秒，tIoU 为 4/8。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[MMAction2 时间重叠](https://github.com/open-mmlab/mmaction2/blob/main/mmaction/models/localizers/utils/proposal_utils.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 157　能将不同片段里的说法和动作拼成同一次演示吗？

**简单 · AI 参考回答**　**只有证据能把两个片段指向同一事件，才能把它们合并描述。**

先核对同一主体、镜头衔接与事件时间。如果 1 分钟处只讲解步骤，5 分钟处才有操作画面，可分别引用，不能据此声称讲解和动作同步发生。证据断档就标明缺口。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 176　手写体和印刷体如何分别处理？

**简单 · AI 参考回答**　**混排文档适合按区域识别，手写和印刷区域分别验证识别准确率。**

先区分版面与文字类型，选择相应 OCR 模型，低置信度字段保留原图并人工核验。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PaddleOCR](https://www.paddleocr.ai/latest/en/index.html)
- 开源实现　[PaddleOCR 检测和识别](https://github.com/PaddlePaddle/PaddleOCR/blob/main/tools/infer/predict_system.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[飞桨 OCR 实践](https://github.com/PaddlePaddle/PaddleOCR/blob/main/README.md)

[海康威视 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/hikvision-agent-first-round-2929422/)

### 365　文档中的图片如何入库以便后续检索？

**简单 · AI 参考回答**　**让图片既能被搜索，又能回到原文理解，关键是把图像、图注和文档位置关联起来。**

提取图片、位置与上下文，按需求做 OCR、图像描述或视觉嵌入。检索项关联原图和版本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[华宇信息 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/thunisoft-agent-development-second-round-2934596/)

### 697　视频生成提示词怎样表达时间变化？

**简单 · AI 参考回答**　分镜写明主体、起止状态、动作顺序与镜头运动，保持角色描述一致并限制单镜头复杂度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Diffusers Wan](https://huggingface.co/docs/diffusers/en/api/pipelines/wan)
- 开源实现　[Wan 文生视频](https://github.com/Wan-Video/Wan2.1/blob/main/wan/text2video.py)
- 论文与评测　[Wan](https://arxiv.org/abs/2503.20314)（摘要）视频生成模型仍需针对具体任务验收。
- 国内开发实践　[通义万相](https://github.com/Wan-Video/Wan2.1/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 698　图像模型与语言模型在产品验收上有什么不同？

**简单 · AI 参考回答**　图像侧更关注构图、局部缺陷与跨图一致性，文本侧更关注事实和结构。都应以用户任务验收。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Diffusers Wan](https://huggingface.co/docs/diffusers/en/api/pipelines/wan)
- 开源实现　[Wan 文生视频](https://github.com/Wan-Video/Wan2.1/blob/main/wan/text2video.py)
- 论文与评测　[Wan](https://arxiv.org/abs/2503.20314)（摘要）视频生成模型仍需针对具体任务验收。
- 国内开发实践　[通义万相](https://github.com/Wan-Video/Wan2.1/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 703　为什么票据识别可能格式完全正确，金额却错了？

**简单 · AI 参考回答**　版面相邻字段容易错配，小数点也可能丢失。核查字段坐标、币种、税额及合计关系。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PaddleOCR](https://www.paddleocr.ai/latest/en/index.html)
- 开源实现　[PaddleOCR 检测和识别](https://github.com/PaddlePaddle/PaddleOCR/blob/main/tools/infer/predict_system.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[飞桨 OCR 实践](https://github.com/PaddlePaddle/PaddleOCR/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

### 921　VideoContext 与单条 VideoSegment 应该保存什么？

**简单 · AI 参考回答**　全局保存视频标识、时长与片段索引，片段记录起止时间、帧引用、转写、屏幕文字和特征。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

### 922　为什么视频块摘要不能直接充当最终证据？

**简单 · AI 参考回答**　摘要会遗漏时间、主体和细节，可先用它定位候选，再回取原帧或带时间戳的转写支撑结论。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

### 963　AAC 与 Opus 用在语音交互时怎样取舍？

**简单 · AI 参考回答**　Opus 支持短帧和灵活码率，适合实时通话。AAC 在文件分发和既有硬件播放链路中兼容性好。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[MDN 音频](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_codecs)
- 开源实现　[FFmpeg Opus](https://github.com/FFmpeg/FFmpeg/blob/master/libavcodec/opus/dec.c)
- 论文与评测　[FFmpeg Opus](https://github.com/FFmpeg/FFmpeg/blob/master/tests/fate/opus.mak)（测试选读）核对音频解码输出，不能代替端到端听测。
- 国内开发实践　[ijkplayer 播放管线](https://github.com/ijkplayer/ijkplayer/blob/master/ijkmedia/ijkplayer/ff_ffplay.c)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

### 964　从 MP4 文件到扬声器，音频要经过哪些步骤？

**简单 · AI 参考回答**　解复用选取音轨，解码为 PCM，再做重采样、声道与格式转换，按时间戳缓冲播放。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[FFmpeg 解复用](https://ffmpeg.org/doxygen/trunk/group__lavf__decoding.html)
- 开源实现　[FFmpeg MOV/MP4](https://github.com/FFmpeg/FFmpeg/blob/master/libavformat/mov.c)
- 论文与评测　[FFmpeg FATE](https://github.com/FFmpeg/FFmpeg/blob/master/tests/fate/mov.mak)（测试选读）回归覆盖 MOV 解复用与时间戳。
- 国内开发实践　[ijkplayer 播放管线](https://github.com/ijkplayer/ijkplayer/blob/master/ijkmedia/ijkplayer/ff_ffplay.c)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

### 965　FFmpeg 的 AVPacket 与 AVStream 分别表示什么？

**简单 · AI 参考回答**　AVStream 描述整条媒体流及时间基等信息，AVPacket 保存一次读取的压缩数据和所属流索引等。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[FFmpeg 解复用](https://ffmpeg.org/doxygen/trunk/group__lavf__decoding.html)
- 开源实现　[FFmpeg MOV/MP4](https://github.com/FFmpeg/FFmpeg/blob/master/libavformat/mov.c)
- 论文与评测　[FFmpeg FATE](https://github.com/FFmpeg/FFmpeg/blob/master/tests/fate/mov.mak)（测试选读）回归覆盖 MOV 解复用与时间戳。
- 国内开发实践　[ijkplayer 播放管线](https://github.com/ijkplayer/ijkplayer/blob/master/ijkmedia/ijkplayer/ff_ffplay.c)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

<a name="medium"></a>

## 中等 · 17 题

### 152　怎样用一句话找视频中的对应画面？

**中等 · AI 参考回答**　用对齐的图文编码器分别嵌入查询与抽样帧，召回相似时刻。给候选补前后帧，再按动作顺序和字幕重排，返回可跳转的时间段。涉及“先开盖再倒水”时单帧不足以证明顺序。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[CLIP](https://arxiv.org/abs/2103.00020)（摘要）自然语言监督可用于跨模态匹配。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 156　怎样用时间 NMS 过滤重复视频候选？

**中等 · AI 参考回答**　每次选得分最高的片段，删除与它的时间 IoU 超过阈值的候选，再从剩余片段选下一条。只在同一视频和同一事件类别内做。相邻动作都重要时可改用软抑制降低分数。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[MMAction2 时间重叠](https://github.com/open-mmlab/mmaction2/blob/main/mmaction/models/localizers/utils/proposal_utils.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 158　如何限定模型只能选择已召回的片段 ID？

**中等 · AI 参考回答**　给模型一份仅含候选 ID 的枚举，允许返回“无匹配”。接口支持约束解码时据此限制生成，服务端再检查成员资格和访问权限。ID 合法也要回看对应帧，确认内容能支撑回答。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 结构化输出](https://developers.openai.com/api/docs/guides/structured-outputs/)
- 开源实现　[OpenAI 解析](https://github.com/openai/openai-python/blob/main/src/openai/lib/_parsing/_completions.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[快手 · 牛客 · 帖子](https://www.nowcoder.com/discuss/954012052081606656?sourceSSR=post)

### 224　如何让漫剧人物和画风跨镜头保持一致？

**中等 · AI 参考回答**　建立角色参考图和风格规范，沿用一致的生成配置，按镜头核验身份特征与色调。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Diffusers Wan](https://huggingface.co/docs/diffusers/en/api/pipelines/wan)
- 开源实现　[Wan 文生视频](https://github.com/Wan-Video/Wan2.1/blob/main/wan/text2video.py)
- 论文与评测　[Wan](https://arxiv.org/abs/2503.20314)（摘要）视频生成模型仍需针对具体任务验收。
- 国内开发实践　[通义万相](https://github.com/Wan-Video/Wan2.1/blob/main/README.md)

[网易 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/netease-agent-development-first-round-2927708/)

### 596　金融文档 OCR 怎么选型？

**中等 · AI 参考回答**　按扫描质量与表格复杂度分层，重点评估金额、负号、小数点和表头对应关系，不能只看字符正确率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[PaddleOCR](https://www.paddleocr.ai/latest/en/index.html)
- 开源实现　[PaddleOCR 检测和识别](https://github.com/PaddlePaddle/PaddleOCR/blob/main/tools/infer/predict_system.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[飞桨 OCR 实践](https://github.com/PaddlePaddle/PaddleOCR/blob/main/README.md)

[博世 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/%E5%8D%9A%E4%B8%96-ai-engineer-intern-first-961947793298419712/)

### 696　AI 素材生成项目如何提高交付成功率？

**中等 · AI 参考回答**　先校验输入和模板，按任务阶段检测无效产物，仅重做失败步骤，统计最终可用素材比例。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Diffusers Wan](https://huggingface.co/docs/diffusers/en/api/pipelines/wan)
- 开源实现　[Wan 文生视频](https://github.com/Wan-Video/Wan2.1/blob/main/wan/text2video.py)
- 论文与评测　[Wan](https://arxiv.org/abs/2503.20314)（摘要）视频生成模型仍需针对具体任务验收。
- 国内开发实践　[通义万相](https://github.com/Wan-Video/Wan2.1/blob/main/README.md)

[快手 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/kuaishou-llm-algo-03-953683777228656640/)

### 785　多模态早融合、中融合、晚融合怎样取舍？

**中等 · AI 参考回答**　早融合便于细粒度交互，中融合让专用编码器先提特征，晚融合适合独立模型合并决策。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF BLIP-2](https://huggingface.co/docs/transformers/en/model_doc/blip-2)
- 开源实现　[HF BLIP-2](https://github.com/huggingface/transformers/blob/main/src/transformers/models/blip_2/modeling_blip_2.py)
- 论文与评测　[BLIP-2](https://arxiv.org/abs/2301.12597)（摘要）用轻量查询模块桥接视觉与语言模型。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-ai-agent-938917486311825408/)

### 786　视觉模型扩展成视觉语言模型要加哪些模块？

**中等 · AI 参考回答**　接入语言模型和视觉到语言的投影或交叉注意力模块，设计图文位置表示，再做对齐训练。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF BLIP-2](https://huggingface.co/docs/transformers/en/model_doc/blip-2)
- 开源实现　[HF BLIP-2](https://github.com/huggingface/transformers/blob/main/src/transformers/models/blip_2/modeling_blip_2.py)
- 论文与评测　[BLIP-2](https://arxiv.org/abs/2301.12597)（摘要）用轻量查询模块桥接视觉与语言模型。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-ai-agent-938917486311825408/)

### 861　视觉语言模型为什么会描述图里不存在的对象？

**中等 · AI 参考回答**　语言先验可能压过视觉证据，低分辨率或漏帧也会遗失信息。用目标定位和反例训练验证改进。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[POPE](https://arxiv.org/abs/2305.10355)（摘要）用对象存在性问题探测视觉幻觉。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-llm-algorithm-938917990588760064/)

### 899　PDF 里的公式和插图如何保留检索能力？

**中等 · AI 参考回答**　公式转为可检索表达式，插图生成带上下文的说明，二者关联页码、原始裁图和周围段落。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Docling · 分层切块和表头复用](https://docling-project.github.io/docling/concepts/chunking/)
- 开源实现　[Docling · 按文件类型选择解析流程](https://github.com/docling-project/docling/blob/main/docling/document_converter.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[未披露 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/unknown-company-ai-agent-application-2923282/)

### 920　没有语音的长视频如何检索关键事件？

**中等 · AI 参考回答**　按镜头变化抽帧，补充 OCR、视觉描述和环境音事件，保留时间轴，用无语音样本单独评测。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[CLIP](https://arxiv.org/abs/2103.00020)（摘要）自然语言监督可用于跨模态匹配。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

### 940　图文问答中图像特征怎样参与语言生成？

**中等 · AI 参考回答**　视觉编码器提取图像 token，经投影对齐语言模型维度，与文本共同参与注意力计算，生成时据此选择相关区域。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-llm-algorithm-first-second-round-2914986/)

### 955　垂直领域任务为什么仍可能选择通用视觉语言模型？

**中等 · AI 参考回答**　比较领域标注量、跨场景泛化和部署成本。若通用模型基础感知更好，可用领域样本补齐任务规则。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

### 956　视觉定位输出点坐标还是边界框，怎样取舍？

**中等 · AI 参考回答**　点击或分割提示只需可靠的内部点，目标范围、重叠判断和裁剪则更适合边界框。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

### 962　MP4 中 moov 保存哪些播放所需的信息？

**中等 · AI 参考回答**　包含影片时长、时间基和音视频轨道信息，常规非分片文件还通过采样表定位媒体数据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[FFmpeg 解复用](https://ffmpeg.org/doxygen/trunk/group__lavf__decoding.html)
- 开源实现　[FFmpeg MOV/MP4](https://github.com/FFmpeg/FFmpeg/blob/master/libavformat/mov.c)
- 论文与评测　[FFmpeg FATE](https://github.com/FFmpeg/FFmpeg/blob/master/tests/fate/mov.mak)（测试选读）回归覆盖 MOV 解复用与时间戳。
- 国内开发实践　[ijkplayer 播放管线](https://github.com/ijkplayer/ijkplayer/blob/master/ijkmedia/ijkplayer/ff_ffplay.c)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

### 981　如何判断视频高光是否符合用户真正关注的内容？

**中等 · AI 参考回答**　把偏好或查询与候选片段匹配，结合事件强度排序。按用户标注的时间区间评估命中和边界重合度。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[米哈游 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/mihoyo-game-ai-agent-qiuzhao-931516614325854208/)

### 1000　视觉智能客服从接收图片到给出建议怎样设计？

**中等 · AI 参考回答**　先检测图片质量并遮蔽个人信息，提取设备型号、报错与可见现象，检索对应手册，证据不足时请求补拍。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[POPE](https://arxiv.org/abs/2305.10355)（摘要）用对象存在性问题探测视觉幻觉。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[杭州微链 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/weilian-ai-application-development-2915481/)

<a name="hard"></a>

## 困难 · 13 题

### 190　BLIP-2 如何连接视觉编码器和语言模型？

**困难 · AI 参考回答**　用可训练的 Q-Former 从冻结的视觉特征提取少量查询表示，再投影到语言模型输入空间。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF BLIP-2](https://huggingface.co/docs/transformers/en/model_doc/blip-2)
- 开源实现　[HF BLIP-2](https://github.com/huggingface/transformers/blob/main/src/transformers/models/blip_2/modeling_blip_2.py)
- 论文与评测　[BLIP-2](https://arxiv.org/abs/2301.12597)（摘要）用轻量查询模块桥接视觉与语言模型。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[SHEIN · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shein-agent-qiuzhao-2913432/)

### 556　视频生成管线如何减少无效重算？

**困难 · AI 参考回答**　先低成本验证脚本和分镜，按依赖并行生成独立素材。修改镜头后只重算依赖它的下游片段。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Diffusers Wan](https://huggingface.co/docs/diffusers/en/api/pipelines/wan)
- 开源实现　[Wan 文生视频](https://github.com/Wan-Video/Wan2.1/blob/main/wan/text2video.py)
- 论文与评测　[Wan](https://arxiv.org/abs/2503.20314)（摘要）视频生成模型仍需针对具体任务验收。
- 国内开发实践　[通义万相](https://github.com/Wan-Video/Wan2.1/blob/main/README.md)

[欢乐互娱 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huanle-huyu-ai-backend-2946454/)

### 671　实时语音对话被用户插话时如何停止旧回答？

**困难 · AI 参考回答**　检测到有效插话后，停止本地播放、清空音频队列并确认旧响应已取消。按实际播放时长截断会话中未听到的部分，再用响应 ID 丢弃迟到分片，防止助手以为用户已听完。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 实时交互](https://developers.openai.com/api/docs/guides/realtime-conversations/)
- 开源实现　[OpenAI realtime](https://github.com/openai/openai-python/blob/main/src/openai/resources/realtime/realtime.py)
- 论文与评测　[Whisper](https://arxiv.org/abs/2212.04356)（摘要）语音识别要覆盖不同环境。
- 国内开发实践　[SRS 实时媒体](https://github.com/ossrs/srs/blob/develop/trunk/src/app/srs_app_rtc_conn.cpp)

[汇川技术 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/huichuan-ai-fullstack-954451244314042368/)

### 797　视觉 token 压缩如何保住票据里的关键小字？

**困难 · AI 参考回答**　按文本密度和字段重要性分配预算，对金额、编号等区域保留高分辨率，用逐字段准确率验收。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[蚂蚁集团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/antgroup-llm-algorithm-01-932089164487458816/)

### 824　文档中的流程图经视觉模型识别后怎样接入 RAG？

**困难 · AI 参考回答**　提取节点、连线方向和分支条件，生成路径描述供检索，保留原图坐标用于复核。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Microsoft GraphRAG · 图索引流程](https://microsoft.github.io/graphrag/index/overview/)
- 开源实现　[LightRAG · 实体关系抽取和关联文本检索](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)
- 论文与评测　[OmniDocBench · 多版式解析评测](https://arxiv.org/html/2412.07626v1)（正文选读）OmniDocBench 分开评估阅读顺序、表格等指标，单一文字识别率不足以代表整页质量。
- 国内开发实践　[MinerU · 中文文档、跨页表格与原文定位](https://github.com/opendatalab/MinerU/blob/master/README_zh-CN.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-lingyang-ai-app-2934421/)

### 904　车载助手如何在噪声环境中支持用户插话？

**困难 · AI 参考回答**　结合回声消除、波束成形和语音活动检测，检测真实插话后暂停播报，保留已确认的对话槽位。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[OpenAI 实时交互](https://developers.openai.com/api/docs/guides/realtime-conversations/)
- 开源实现　[OpenAI realtime](https://github.com/openai/openai-python/blob/main/src/openai/resources/realtime/realtime.py)
- 论文与评测　[Whisper](https://arxiv.org/abs/2212.04356)（摘要）语音识别要覆盖不同环境。
- 国内开发实践　[SRS 实时媒体](https://github.com/ossrs/srs/blob/develop/trunk/src/app/srs_app_rtc_conn.cpp)

[蔚来 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/nio-llm-algorithm-intern-first-round-930755708008558592/)

### 919　怎样验证一分钟片段加五分钟视频块的设计？

**困难 · AI 参考回答**　对比不同粒度和单一粒度，在短事件和跨段问题上分别测时间定位、问答准确率与处理成本。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

### 923　怎样区分视频里没答案、解析漏掉和检索失败？

**困难 · AI 参考回答**　核查标注时间段的原片，依次比对抽帧、转写、入库片段和候选排名，定位证据消失的环节。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF CLIP](https://huggingface.co/docs/transformers/en/model_doc/clip)
- 开源实现　[Moment-DETR 时段排序](https://github.com/jayleicn/moment_detr/blob/main/moment_detr/inference.py)
- 论文与评测　[QVHighlights](https://arxiv.org/abs/2107.09609)（摘要）联合评估查询相关片段定位与高光检测。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[阿里巴巴 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/alibaba-ai-agent-interview-06-931373218588348416/)

### 941　Qwen 系列如何改进多模态位置编码的频率分配？

**困难 · AI 参考回答**　Qwen2-VL 的多模态旋转位置编码分别表示时间、高度和宽度。Qwen3-VL 改用交错布局，把三个轴的分量交织到不同频段，减少按连续频段切分造成的轴间不均衡。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[百度 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/baidu-llm-algorithm-first-second-round-2914986/)

### 952　视频生成管线怎样避免音画不同步或字幕缺失？

**困难 · AI 参考回答**　把各轨的呈现时间戳按各自时间基换算到同一时间轴，检查起点偏移、长片漂移和字幕空洞。可变帧率视频按时间戳对齐，单纯统一帧率无法保证口型同步。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[FFmpeg 时间戳](https://www.ffmpeg.org/ffmpeg.html)
- 开源实现　[FFmpeg MOV/MP4](https://github.com/FFmpeg/FFmpeg/blob/master/libavformat/mov.c)
- 论文与评测　[FFmpeg FATE](https://github.com/FFmpeg/FFmpeg/blob/master/tests/fate/mov.mak)（测试选读）回归覆盖 MOV 解复用与时间戳。
- 国内开发实践　[ijkplayer 播放管线](https://github.com/ijkplayer/ijkplayer/blob/master/ijkmedia/ijkplayer/ff_ffplay.c)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-llm-algorithm-934237893025890304/)

### 954　普通一维 RoPE 直接用于视频 patch 有什么局限？

**困难 · AI 参考回答**　按帧和空间顺序展平后，序列距离混合了时间与空间，无法直接区分跨帧同位置和同帧邻近区域。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF Qwen3-VL](https://huggingface.co/docs/transformers/en/model_doc/qwen3_vl)
- 开源实现　[HF Qwen3-VL](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3_vl/modeling_qwen3_vl.py)
- 论文与评测　[Qwen3-VL](https://arxiv.org/abs/2511.21631)（摘要）技术报告介绍交错位置编码与视频时间对齐。
- 国内开发实践　[通义 Qwen3-VL](https://github.com/QwenLM/Qwen3-VL/blob/main/README.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

### 957　SAM 2 怎样把单帧分割扩展到视频跟踪？

**困难 · AI 参考回答**　将提示和当前帧特征与历史记忆结合，解码目标掩码，再把选定帧的结果编码回记忆供后续使用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[HF SAM2](https://huggingface.co/docs/transformers/en/model_doc/sam2_video)
- 开源实现　[SAM2 视频](https://github.com/facebookresearch/sam2/blob/main/sam2/sam2_video_predictor.py)
- 论文与评测　[SAM 2](https://arxiv.org/abs/2408.00714)（摘要）流式记忆支持视频分割。
- 国内开发实践　[上海 AI Lab MMAction2](https://github.com/open-mmlab/mmaction2/blob/main/README_zh-CN.md)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-02-934254955836297216/)

### 966　H.264 中 IDR 帧和普通 I 帧有什么区别？

**困难 · AI 参考回答**　普通 I 图像自身用帧内编码，后面的图像仍可能引用它之前的参考图像。IDR 会切断这种依赖。做随机起播还要确保解码器能拿到对应的 SPS、PPS。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC6184 H264](https://www.rfc-editor.org/rfc/rfc6184.txt)
- 开源实现　[FFmpeg H264](https://github.com/FFmpeg/FFmpeg/blob/master/libavcodec/h264_slice.c)
- 论文与评测　[FFmpeg H264](https://github.com/FFmpeg/FFmpeg/blob/master/tests/fate/h264.mak)（测试选读）标准样例可用于解码回归。
- 国内开发实践　[ijkplayer 播放管线](https://github.com/ijkplayer/ijkplayer/blob/master/ijkmedia/ijkplayer/ff_ffplay.c)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)
