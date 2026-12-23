---
title: 局域网加密通信系统
shortTitle: Encrypted LAN Chat
brief: 支持 RSA 与 ECIES 两种非对称加密方案，结合 SHA-256 完整性校验和可选 DSA 签名，通过独立队列实现多客户端广播。
summary: 客户端负责加密、签名和完整性校验，服务端负责管理 TCP 会话与消息顺序。我用 Java 21 虚拟线程和每条连接独立的发送队列，将加密协议与并发广播分开处理。
tags: [Java 21, TCP, RSA, ECIES, SHA-256, DSA]
category: 网络通信与应用密码学
status: completed
published: true
code: https://github.com/Escapeeeeeeeee/encrypted-lan-chat
---

## 一条加密消息如何传递？

<figure>
  <a href="/images/message-flow.svg" target="_blank" rel="noopener" aria-label="在新标签页查看消息封装与传输原图">
    <img src="/images/message-flow.svg" width="820" height="918" alt="发送端加密并计算原文摘要，封装后可追加签名。服务端分发到各连接队列，接收端验签、解密并比对摘要。" />
  </a>
  <figcaption>加密消息的封装、广播与校验 · 点击查看原图</figcaption>
</figure>

1. **发送端加密。** [消息编解码器](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/main/java/chat/crypto/MessageCodec.java)将原文转成 UTF-8 字节，可以选择 RSA 或基于椭圆曲线的 ECIES（界面标为 ECC）做公钥加密，同时计算原文的 SHA-256 摘要。
2. **构造消息帧。** 客户端将模式标记、经过 Base64 编码的密文和摘要拼成消息体。若开启 DSA 签名，则对这个消息体签名，把签名追加在末尾，通过 TCP 按行发送。
3. **服务端广播。** 服务端在消息帧前加上昵称，按连接分发。整个过程无须解密正文。
4. **接收端校验。** 接收方分离昵称和消息帧，若有签名则先验签。接着用对应私钥解密，重新计算原文的 SHA-256 摘要，与随帧收到的摘要比对，检查完整性。

当前版本由多个客户端共用一套密钥，昵称也在签名范围之外。验签结果无法证明昵称归属。系统尚未实现独立身份认证与会话密钥协商，仅适合传输非敏感内容。

## 慢连接如何影响多人广播？

如果服务端依次向每个客户端写入消息，一条迟迟写不完的连接就会让后面的接收者一起等待。这个项目把广播拆成两个步骤。

1. **确定顺序。** [服务端](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/main/java/chat/net/ChatServer.java)在同一把锁下维护在线名单，并把消息依次放入其他在线用户各自的发送队列。
2. **独立写出。** 每条连接由单独的虚拟线程从队列取出消息，写入 TCP 套接字。每个队列最多容纳 256 条待发消息，队列满时服务端断开该连接，限制慢客户端占用的队列空间。

## 消息正文与控制命令怎样共用一条连接？

在输入框里键入 `/exit`，用户可能只是想告诉朋友怎么退出。为避免服务端把这句聊天内容当成命令，[消息编解码器](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/main/java/chat/crypto/MessageCodec.java)将含有换行或协议保留字的正文封装为单行消息帧，接收端再还原原文。

## 三个客户端如何验证消息顺序

[并发测试](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/test/java/chat/ChatFlowTest.java)建立三条 TCP 连接。甲、乙同时发送各自编号为 0 到 49 的消息。丙读取 100 条消息，允许两个来源交错到达，逐条检查每个发送者的序号是否连续。

[界面测试](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/test/java/chat/ClientPanelTest.java)覆盖密钥生成与加载、加密预览、还原及签名收发。[协议测试](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/test/java/chat/ChatFlowTest.java)还会分别验证 RSA 与 ECIES 模式下，接收方能否恢复原文并通过摘要和签名校验。
