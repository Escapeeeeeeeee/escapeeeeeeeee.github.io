---
title: 多客户端局域网聊天系统
shortTitle: LAN Chat
brief: 基于 TCP 实现多人消息广播和在线会话管理，在桌面端演示消息加解密与签名验证。
summary: 用 Java 和 TCP 实现多人实时通信。服务端维护在线会话、分发消息，桌面客户端提供消息加解密、摘要比对与签名验证。
tags: [Java 21, Swing, TCP, Maven]
category: 网络与桌面应用
status: completed
published: true
code: https://github.com/Escapeeeeeeeee/encrypted-lan-chat
---

## 一条消息怎样到达多个窗口

客户端通过 TCP 连接到服务端。用户加入后，服务端登记会话并更新在线列表。发送消息时，服务端将消息分发给在线客户端，各个窗口独立接收和显示内容。

服务端需要同时处理多条连接。如果某个客户端连上后迟迟没有提交昵称，其他人仍应能够加入。一条连接异常中断时，服务端还需要及时移除对应会话，让剩余客户端收到最新的在线列表。

## 消息处理

桌面端将文本收发与消息处理分开。可以比较明文与密文的表示，使用 SHA-256 比对摘要，或通过数字签名验证消息。项目使用现有密码库，运行时使用本地生成的演示密钥。

项目面向本地通信实验。默认服务端仅监听本机回环地址，仓库不分发私钥。两个演示窗口共用同一套密钥，签名校验无法证明发送者的昵称归属。请使用虚构消息进行测试。

## 如何验证会话行为

[通信测试](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/test/java/chat/ChatFlowTest.java)在本机启动服务端，让多个客户端通过真实 TCP 套接字加入会话，检查广播、重名处理、在线列表更新和异常断开。[界面测试](https://github.com/Escapeeeeeeeee/encrypted-lan-chat/blob/main/src/test/java/chat/ClientPanelTest.java)操作两个 Swing 客户端，验证从生成密钥到发送签名消息的完整流程。
