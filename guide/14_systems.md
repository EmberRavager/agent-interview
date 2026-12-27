# 网络与操作系统 · 23 题

[专题目录](README.md) · [面经来源](sources.md)

## 166　客户端和服务端跨网关，一次 curl 请求如何往返？

**AI 参考回答**　解析域名，按路由将包交给下一跳，建立连接并按需协商 TLS，服务端处理后按返回路由响应。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

## 167　ARP 解决哪一段寻址问题？

**AI 参考回答**　在本地 IPv4 链路内把下一跳地址解析为 MAC。跨网段时查询网关而非远端主机。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

## 180　单向传输 100ms、服务端处理 70ms，一次 HTTP 请求多久？

**AI 参考回答**　已建连接、对称链路且忽略传输体积时约 270ms。新连接还需计算握手成本。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

## 416　进程和线程的资源隔离有何不同？

**AI 参考回答**　进程通常拥有独立地址空间，同一进程的线程共享堆和文件描述符，各有栈与寄存器状态。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 417　为什么线程切换通常比跨进程切换便宜？

**AI 参考回答**　同进程切换通常不换地址空间，能减少页表相关开销，但调度与缓存扰动仍存在。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 418　内核态和用户态的边界是什么？

**AI 参考回答**　处理器权限级别限制特权操作。用户程序通过系统调用等受控入口请求内核服务。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 419　TCP 建连为什么需要三次握手？

**AI 参考回答**　双方都要确认对方的初始序号和收发能力。中间一次可合并确认与发起，最后一次确认服务端序号。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 420　TCP 拥塞控制如何调整发送速度？

**AI 参考回答**　按网络反馈调节拥塞窗口，典型过程包括慢启动、拥塞避免和丢包恢复，具体行为取决于算法。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 421　UDP 上怎样实现可靠传输？

**AI 参考回答**　应用层增加包序号、确认、重传和去重，根据需求实现排序、流量控制与拥塞控制。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 422　epoll 怎样支持 I/O 多路复用？

**AI 参考回答**　应用注册关注的文件描述符，内核维护就绪事件，等待调用批量返回可处理项。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 423　零拷贝减少了哪些开销？

**AI 参考回答**　以 sendfile 为例，数据可从内核文件缓存进入网络发送路径，减少用户态往返拷贝与系统调用。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

## 424　TCP 为什么会出现粘包和半包？

**AI 参考回答**　TCP 提供字节流，不保留应用消息边界。接收方要按长度或分隔协议增量组帧。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 425　TCP 连接关闭后为何保留 TIME_WAIT？

**AI 参考回答**　主动关闭端通常等待 2MSL，以重发最后的确认并让旧报文过期。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 426　写时复制为什么能节省内存？

**AI 参考回答**　多个使用者先共享只读页面，有一方写入时才复制相应页面，避免提前复制全部数据。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

## 427　经典 WebSocket 如何通过 HTTP 升级连接？

**AI 参考回答**　客户端以 HTTP/1.1 发起 Upgrade 握手，服务端验证后返回 101 和确认字段，之后交换双向帧。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 428　为什么登录系统分 Access Token 和 Refresh Token？

**AI 参考回答**　短期访问凭证用于日常请求，刷新凭证只用于续期，可独立轮换、撤销和保护。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

## 429　进程之间有哪些通信方式？

**AI 参考回答**　本机可用管道、消息队列、共享内存和 Unix 域套接字，跨机器通常用网络套接字。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

## 430　管道通信有什么特点？

**AI 参考回答**　匿名管道通常提供单向字节流，缓冲容量有限，读写需要处理阻塞与关闭，常用于有亲缘关系的进程。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

## 431　TCP 的可靠传输等于通信安全吗？

**AI 参考回答**　序号、确认和重传用于可靠交付，不能单独保证身份认证和保密性。敏感传输应使用 TLS。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

## 432　RPC 把一次远程调用拆成哪些步骤？

**AI 参考回答**　客户端序列化请求并选择服务实例，网络传输后服务端分派执行，再返回结果。需处理超时与失败。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

## 794　内部服务该选 HTTP 接口还是 RPC 框架？

**AI 参考回答**　先区分传输与调用抽象，RPC 也能走 HTTP。跨团队开放接口看兼容性，强契约内部调用看代码生成和治理。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-938174888861253632/)

## 967　WebRTC 的实时媒体链路由哪些部分组成？

**AI 参考回答**　信令交换会话信息，ICE 选择路径，DTLS-SRTP 保护媒体，RTP 与 RTCP 承载数据及质量反馈。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

## 968　WebRTC 前向纠错挤占带宽时怎样优化？

**AI 参考回答**　依据丢包、往返时间和可用码率动态调整冗余比例，留出媒体预算，并比较卡顿和恢复率。

*待复核 · 旧版 AI 简答，尚未完成四层资料对照。*

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)
