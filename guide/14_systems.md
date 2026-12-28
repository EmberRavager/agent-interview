# 网络与操作系统 · 23 题

[专题目录](README.md) · [面经来源](sources.md)

[简单 · 15 题](#easy) → [中等 · 3 题](#medium) → [困难 · 5 题](#hard)

<a name="easy"></a>

## 简单 · 15 题

### 166　客户端和服务端跨网关，一次 curl 请求如何往返？

**简单 · AI 参考回答**　**跨网段时，请求由路由器逐跳转发到服务端，响应按回程路由返回，往返路径可以不同。**

解析域名，按路由将包交给下一跳，建立连接并按需协商 TLS，服务端处理后按返回路由响应。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC9110 HTTP](https://www.rfc-editor.org/rfc/rfc9110.txt)
- 开源实现　[Linux TCP](https://github.com/torvalds/linux/blob/v6.6/net/ipv4/tcp_input.c)
- 论文与评测　[Linux TCP 传输基准](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/net/tcp_mmap.c)（测试选读）区分发送、接收与复制开销，用于对照字节流传输效果。
- 国内开发实践　[JavaGuide HTTP](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/http-vs-https.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

### 167　ARP 解决哪一段寻址问题？

**简单 · AI 参考回答**　**ARP 解决的是本地链路上下一跳 IPv4 地址对应哪个硬件地址。**

在本地 IPv4 链路内把下一跳地址解析为 MAC。跨网段时查询网关而非远端主机。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC826 ARP](https://www.rfc-editor.org/rfc/rfc826.txt)
- 开源实现　[Linux ARP](https://github.com/torvalds/linux/blob/master/net/ipv4/arp.c)
- 论文与评测　[Linux ARP 测试](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/net/arp_ndisc_evict_nocarrier.sh)（测试选读）检查链路变化后的邻居表。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-second-round-2923110/)

### 180　单向传输 100ms、服务端处理 70ms，一次 HTTP 请求多久？

**简单 · AI 参考回答**　**复用连接、回程也耗时 100 ms 且忽略报文传输时间时，一次往返约 270 ms。**

请求去程 100 ms，服务端处理 70 ms，响应回程 100 ms。若是新建 HTTPS 连接，还要考虑域名解析、建连和握手，其中有些步骤可以复用或重叠。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC9110 HTTP](https://www.rfc-editor.org/rfc/rfc9110.txt)
- 开源实现　[Linux TCP](https://github.com/torvalds/linux/blob/v6.6/net/ipv4/tcp_input.c)
- 论文与评测　[Linux TCP 传输基准](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/net/tcp_mmap.c)（测试选读）区分发送、接收与复制开销，用于对照字节流传输效果。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[科大讯飞 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/iflytek-agent-development-2918952/)

### 416　进程和线程的资源隔离有何不同？

**简单 · AI 参考回答**　**进程通常隔离地址空间，同一进程的线程共享地址空间，但各自维护栈和寄存器状态。**

进程通常拥有独立地址空间，同一进程的线程共享堆和文件描述符，各有栈与寄存器状态。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux clone](https://man7.org/linux/man-pages/man2/clone.2.html)
- 开源实现　[Linux fork](https://github.com/torvalds/linux/blob/master/kernel/fork.c)
- 论文与评测　[Linux 写时复制自测](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/mm/cow.c)（测试选读）检查映射共享与私有写入的隔离行为。
- 国内开发实践　[JavaGuide 进程](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-02.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 417　为什么线程切换通常比跨进程切换便宜？

**简单 · AI 参考回答**　**同一进程内切换线程通常能复用地址空间，减少页表切换和地址转换缓存失效的代价。**

同进程切换通常不换地址空间，能减少页表相关开销，但调度与缓存扰动仍存在。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux 调度](https://man7.org/linux/man-pages/man7/sched.7.html)
- 开源实现　[Linux 线程切换](https://github.com/torvalds/linux/blob/master/kernel/sched/core.c)
- 论文与评测　[Linux 管道调度基准](https://github.com/torvalds/linux/blob/master/tools/perf/bench/sched-pipe.c)（测试选读）通过管道往返对比线程和进程调度场景。
- 国内开发实践　[JavaGuide 进程](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-02.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 418　内核态和用户态的边界是什么？

**简单 · AI 参考回答**　**边界由硬件权限定义，用户程序要通过受控入口请求内核访问受保护资源。**

处理器权限级别限制特权操作。用户程序通过系统调用等受控入口请求内核服务。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux 系统调用](https://man7.org/linux/man-pages/man2/syscalls.2.html)
- 开源实现　[Linux sendfile](https://github.com/torvalds/linux/blob/master/fs/read_write.c)
- 论文与评测　[Linux 管道调度基准](https://github.com/torvalds/linux/blob/master/tools/perf/bench/sched-pipe.c)（测试选读）通过管道往返对比线程和进程调度场景。
- 国内开发实践　[JavaGuide 操作系统](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-01.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 419　TCP 建连为什么需要三次握手？

**简单 · AI 参考回答**　**三次握手让双方各自发出的初始序列号都得到对方确认。**

客户端发 SYN，服务端用 SYN 加 ACK 确认客户端序号并给出自己的初始序号。第三次 ACK 让服务端知道自己的序号也被收到，避免把过期 SYN 当作已建连接。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC9293 TCP](https://www.rfc-editor.org/rfc/rfc9293.txt)
- 开源实现　[Linux TCP](https://github.com/torvalds/linux/blob/v6.6/net/ipv4/tcp_input.c)
- 论文与评测　[Linux TCP 传输基准](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/net/tcp_mmap.c)（测试选读）区分发送、接收与复制开销，用于对照字节流传输效果。
- 国内开发实践　[JavaGuide TCP 握手](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/tcp-connection-and-disconnection.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 424　TCP 为什么会出现粘包和半包？

**简单 · AI 参考回答**　**TCP 只保证字节有序到达，不保留应用每次写入的消息边界。**

TCP 提供字节流，不保留应用消息边界。接收方要按长度或分隔协议增量组帧。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC9293 TCP](https://www.rfc-editor.org/rfc/rfc9293.txt)
- 开源实现　[Linux TCP](https://github.com/torvalds/linux/blob/v6.6/net/ipv4/tcp_input.c)
- 论文与评测　[Linux TCP 传输基准](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/net/tcp_mmap.c)（测试选读）区分发送、接收与复制开销，用于对照字节流传输效果。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 425　TCP 连接关闭后为何保留 TIME_WAIT？

**简单 · AI 参考回答**　**TIME_WAIT 让最后一个 ACK 丢失时仍能响应重传，也让旧连接的迟到报文有时间消失。**

主动关闭端通常等待 2MSL，以重发最后的确认并让旧报文过期。若对端重发 FIN，仍能回复 ACK。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC9293 TCP](https://www.rfc-editor.org/rfc/rfc9293.txt)
- 开源实现　[Linux TCP](https://github.com/torvalds/linux/blob/v6.6/net/ipv4/tcp_input.c)
- 论文与评测　[Linux TCP 传输基准](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/net/tcp_mmap.c)（测试选读）区分发送、接收与复制开销，用于对照字节流传输效果。
- 国内开发实践　[JavaGuide TCP 握手](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/tcp-connection-and-disconnection.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 427　经典 WebSocket 如何通过 HTTP 升级连接？

**简单 · AI 参考回答**　**经典 WebSocket 在 HTTP/1.1 上发起 Upgrade 握手，服务器接受后沿原连接交换 WebSocket 帧。**

客户端以 HTTP/1.1 发起 Upgrade 握手，服务端验证后返回 101 和确认字段，之后交换双向帧。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC6455 WebSocket](https://www.rfc-editor.org/rfc/rfc6455.txt)
- 开源实现　[ws 连接与消息](https://github.com/websockets/ws/blob/master/lib/websocket.js)
- 论文与评测　[ws 测试](https://github.com/websockets/ws/blob/master/test/websocket.test.js)（测试选读）涵盖建立连接、消息与断开。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 428　为什么登录系统分 Access Token 和 Refresh Token？

**简单 · AI 参考回答**　**拆分凭证可以让频繁使用的访问令牌尽快失效，同时允许用户在授权有效期内续期。**

短期访问凭证用于日常请求，刷新凭证只用于续期，可独立轮换、撤销和保护。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC6749 OAuth](https://www.rfc-editor.org/rfc/rfc6749.txt)
- 开源实现　[Go OAuth](https://github.com/golang/oauth2/blob/master/oauth2.go)
- 论文与评测　[OAuth2 测试](https://github.com/golang/oauth2/blob/master/oauth2_test.go)（测试选读）校验令牌刷新与授权处理。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[美团 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/meituan-fullstack-intern-first-round-2924710/)

### 429　进程之间有哪些通信方式？

**简单 · AI 参考回答**　**进程可以通过管道、消息队列、共享内存或套接字交换数据，选择取决于通信范围与同步成本。**

本机可用管道、消息队列、共享内存和 Unix 域套接字，跨机器通常用网络套接字。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux pipe](https://man7.org/linux/man-pages/man7/pipe.7.html)
- 开源实现　[Linux pipe](https://github.com/torvalds/linux/blob/master/fs/pipe.c)
- 论文与评测　[Linux 管道调度基准](https://github.com/torvalds/linux/blob/master/tools/perf/bench/sched-pipe.c)（测试选读）通过管道往返对比线程和进程调度场景。
- 国内开发实践　[JavaGuide 进程](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-02.md)

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

### 430　管道通信有什么特点？

**简单 · AI 参考回答**　**普通管道是容量有限的字节流，读写双方天然受到对方处理速度的影响。**

匿名管道通常提供单向字节流，缓冲容量有限，读写需要处理阻塞与关闭，常用于有亲缘关系的进程。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux pipe](https://man7.org/linux/man-pages/man7/pipe.7.html)
- 开源实现　[Linux pipe](https://github.com/torvalds/linux/blob/master/fs/pipe.c)
- 论文与评测　[Linux 管道调度基准](https://github.com/torvalds/linux/blob/master/tools/perf/bench/sched-pipe.c)（测试选读）通过管道往返对比线程和进程调度场景。
- 国内开发实践　[JavaGuide 操作系统](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-01.md)

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

### 431　TCP 的可靠传输等于通信安全吗？

**简单 · AI 参考回答**　**TCP 负责可靠有序地传输字节，通信保密和对端身份认证还需要 TLS 等机制。**

序号、确认和重传用于可靠交付，不能单独保证身份认证和保密性。敏感传输应使用 TLS。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.txt)
- 开源实现　[Go TLS 连接](https://github.com/golang/go/blob/master/src/crypto/tls/conn.go)
- 论文与评测　[Go TLS 连接测试](https://github.com/golang/go/blob/master/src/crypto/tls/conn_test.go)（测试选读）测试安全连接读写行为。
- 国内开发实践　[JavaGuide HTTP](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/http-vs-https.md)

[水滴公司 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/shuidi-ai-fullstack-first-round-2930334/)

### 432　RPC 把一次远程调用拆成哪些步骤？

**简单 · AI 参考回答**　**RPC 把本地方法调用转换成一次跨进程请求，再把远端结果或错误传回调用方。**

客户端序列化请求并选择服务实例，网络传输后服务端分派执行，再返回结果。需处理超时与失败。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[gRPC 调用](https://grpc.io/docs/what-is-grpc/core-concepts/)
- 开源实现　[gRPC Go](https://github.com/grpc/grpc-go/blob/master/stream.go)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[小红书 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/xiaohongshu-agent-first-2949341/)

<a name="medium"></a>

## 中等 · 3 题

### 422　epoll 怎样支持 I/O 多路复用？

**中等 · AI 参考回答**　应用注册关注的文件描述符，内核维护就绪事件，等待调用批量返回可处理项。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux epoll](https://man7.org/linux/man-pages/man7/epoll.7.html)
- 开源实现　[Linux eventpoll](https://github.com/torvalds/linux/blob/master/fs/eventpoll.c)
- 论文与评测　[Linux epoll 唤醒测试](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/filesystems/epoll/epoll_wakeup_test.c)（测试选读）对照不同等待者与就绪通知。
- 国内开发实践　[JavaGuide 操作系统](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-01.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 426　写时复制为什么能节省内存？

**中等 · AI 参考回答**　多个使用者先共享只读页面，有一方写入时才复制相应页面，避免提前复制全部数据。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux clone](https://man7.org/linux/man-pages/man2/clone.2.html)
- 开源实现　[Linux fork](https://github.com/torvalds/linux/blob/master/kernel/fork.c)
- 论文与评测　[Linux 写时复制自测](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/mm/cow.c)（测试选读）检查映射共享与私有写入的隔离行为。
- 国内开发实践　[JavaGuide 操作系统](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-01.md)

[度小满 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/duxiaoman-backend-first-round-2913246/)

### 794　内部服务该选 HTTP 接口还是 RPC 框架？

**中等 · AI 参考回答**　先区分传输与调用抽象，RPC 也能走 HTTP。跨团队开放接口看兼容性，强契约内部调用看代码生成和治理。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[gRPC 调用](https://grpc.io/docs/what-is-grpc/core-concepts/)
- 开源实现　[gRPC Go](https://github.com/grpc/grpc-go/blob/master/stream.go)
- 论文与评测　[Dapper · 分布式调用追踪](https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/)（摘要）跨服务追踪可以关联同一次请求的不同执行环节。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-ai-agent-938174888861253632/)

<a name="hard"></a>

## 困难 · 5 题

### 420　TCP 拥塞控制如何调整发送速度？

**困难 · AI 参考回答**　按网络反馈调节拥塞窗口，典型过程包括慢启动、拥塞避免和丢包恢复，具体行为取决于算法。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[TCP 拥塞控制](https://www.rfc-editor.org/rfc/rfc5681.txt)
- 开源实现　[Linux TCP](https://github.com/torvalds/linux/blob/v6.6/net/ipv4/tcp_input.c)
- 论文与评测　[Linux TCP 传输基准](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/net/tcp_mmap.c)（测试选读）区分发送、接收与复制开销，用于对照字节流传输效果。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 421　UDP 上怎样实现可靠传输？

**困难 · AI 参考回答**　应用层增加包序号、确认、重传和去重，根据需求实现排序、流量控制与拥塞控制。可优先评估 QUIC，实时媒体则先判断过期数据是否值得重传。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[RFC9000 QUIC](https://www.rfc-editor.org/rfc/rfc9000.txt)
- 开源实现　[quic-go ACK 和丢包](https://github.com/quic-go/quic-go/blob/master/internal/ackhandler/sent_packet_handler.go)
- 论文与评测　[quic-go 重传测试](https://github.com/quic-go/quic-go/blob/master/internal/ackhandler/sent_packet_handler_test.go)（测试选读）检查丢包检测和确认处理。
- 国内开发实践　[JavaGuide 网络](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/network/other-network-questions.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 423　零拷贝减少了哪些开销？

**困难 · AI 参考回答**　以 sendfile 为例，数据可从内核文件缓存进入网络发送路径，减少用户态往返拷贝与系统调用。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[Linux sendfile](https://man7.org/linux/man-pages/man2/sendfile.2.html)
- 开源实现　[Linux sendfile](https://github.com/torvalds/linux/blob/master/fs/read_write.c)
- 论文与评测　[Linux splice 测试](https://github.com/torvalds/linux/blob/master/tools/testing/selftests/splice/short_splice_read.sh)（测试选读）跨文件和管道传输要检查实际读取量。
- 国内开发实践　[JavaGuide 操作系统](https://github.com/Snailclimb/JavaGuide/blob/main/docs/cs-basics/operating-system/operating-system-basic-questions-01.md)

[字节跳动 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/bytedance-volcano-engine-agent-autumn-first-round-2923108/)

### 967　WebRTC 的实时媒体链路由哪些部分组成？

**困难 · AI 参考回答**　信令交换会话信息，ICE 选择路径，DTLS-SRTP 保护媒体，RTP 与 RTCP 承载数据及质量反馈。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WebRTC](https://www.rfc-editor.org/rfc/rfc8825.txt)
- 开源实现　[Pion WebRTC](https://github.com/pion/webrtc/blob/master/peerconnection.go)
- 论文与评测　[Pion 连接测试](https://github.com/pion/webrtc/blob/master/peerconnection_test.go)（测试选读）检查媒体轨道、连接协商和状态。
- 国内开发实践　[SRS 实时媒体](https://github.com/ossrs/srs/blob/develop/trunk/src/app/srs_app_rtc_conn.cpp)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)

### 968　WebRTC 前向纠错挤占带宽时怎样优化？

**困难 · AI 参考回答**　依据丢包、往返时间和可用码率动态调整冗余比例，留出媒体预算，并比较卡顿和恢复率。

**回答依据 · 2026-12-27**

- 官方文档与工程博客　[WebRTC FEC](https://www.rfc-editor.org/rfc/rfc8854.txt)
- 开源实现　[Pion WebRTC](https://github.com/pion/webrtc/blob/master/peerconnection.go)
- 论文与评测　[Pion 连接测试](https://github.com/pion/webrtc/blob/master/peerconnection_test.go)（测试选读）检查媒体轨道、连接协商和状态。
- 国内开发实践　[SRS 实时媒体](https://github.com/ossrs/srs/blob/develop/trunk/src/app/srs_app_rtc_conn.cpp)

[京东 · 面灵面经 · 二次整理](https://mj.mianlingai.com/interview/jd-llm-algorithm-934254714856669184/)
