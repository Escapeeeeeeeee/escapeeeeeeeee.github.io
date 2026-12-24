---
title: 基于混合智能体架构的电商售后工单处理系统
shortTitle: TicketFlow 工单系统
projectLabel: 混合智能体工作流
brief: 按工单诉求调度物流、售后与投诉智能体，退款须经确认和审批。用 DeepSeek V4 Pro 对比五种处理策略的完成情况和调用开销。
summary: 消费者少收了一个包裹，还发现收到的商品有破损。TicketFlow 让物流和售后智能体分别查证，客服可以回看每条证据。涉及退款时，还要由消费者确认、客服审批，再由业务服务核对可退金额。
tags: [LangGraph, FastAPI, MySQL, React, TypeScript]
category: 智能体与业务自动化
status: completed
published: true
featured: true
order: 1
code: https://github.com/Escapeeeeeeeee/ticketflow-agent
---

## 从一张拆包工单开始

> TF10003 三个包裹少了一个，收到的另一个又坏了。

这句留言包含两个需要分别查证的问题。少收的包裹有没有发出？已经收到的商品中，哪一件需要售后？

在本地模拟中，物流记录显示两个包裹已签收、一个仍在运输。订单里有无线耳机、充电器和手机支架，留言没有说明损坏的是哪一件。系统先答复包裹进度，再追问商品与数量，工单停在「待补充」状态。

<figure>
  <a href="/images/ticketflow.png" target="_blank" rel="noopener" aria-label="查看 TicketFlow 工单工作台原图">
    <img src="/images/ticketflow.png" width="1440" height="1101" alt="工作台同时显示订单明细、工单对话和物流与售后两条子任务的执行轨迹" />
  </a>
  <figcaption>合成订单 TF10003 · 右侧显示监督者计划和并行子任务，点击查看原图</figcaption>
</figure>

## 任务路由与工具调用

服务端先核对订单归属和请求范围。默认策略 `single` 用规则处理常规查件，需要动态取证时交给单个智能体。开启 `hybrid` 后，[LangGraph 监督者](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/app/agent/graphs.py)可以把多个调查目标分派给不同角色并行处理。遇到签收争议或消费者明确要求人工客服时，系统会转交人工。

| 调查范围 | 可调用的工具 |
| --- | --- |
| 共享订单信息 | `get_order` |
| 物流调查 | `get_logistics` |
| 售后分析 | `get_order_items`、`get_after_sales_policy`、`check_eligibility` |
| 投诉核查 | `get_ticket_history` |

[六个工具](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/app/agent/tools.py)只允许读取本单事实或试算资格。图中的工单产生七次工具调用，其中三次用于逐件试算。模型只有在查到商品明细之后才能申请试算，服务端还会校验明细编号与数量。消费者改口或客服接管后，后台会拦截迟到的自动答复，并保留已经发生的模型用量。

## 并发退款与额度预占

同一笔订单还可退 100 元，两张工单各申请 80 元。分别生成方案时两笔都满足额度限制，审批提交时余额可能已经改变。

消费者确认后，客服审核绑定到具体方案。[业务服务](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/app/actions.py)在 MySQL 事务中锁定订单和商品明细，重新检查订单版本、政策、时效与余额。[并发测试](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/tests/test_mysql_workflows.py)中只有一笔成功预占 80 元，另一份方案失效并返回追问。

如果申请已经登记但响应超时，后台按原操作编号查证。查不到确定结果时，保留预占并交由人工处理。审批进程重启后，LangGraph 从检查点恢复执行位置，最终决定仍从 MySQL 读取。

## 同一张工单，为什么实测转了人工？

把开头那张工单交给 DeepSeek V4 Pro，混合路由在第 5 轮对照（`tf-9`）中得到了不同的结果。物流调查顺利完成，售后智能体提交的试算请求却超出了当前订单明细允许的范围。服务端拒绝了这次调用，工单转交人工，没有生成售后申请。由于系统没有按预期追问损坏商品，这题记为失败。

这一轮每组都处理了 29 条合成对话。下表按整条流程统计，包含没有请求模型就能处理的工单。

| 调查策略 | 全程通过 | 模型请求 |
| --- | ---: | ---: |
| A · 规则 | 25/29 | 0 |
| B · 单次规划 | 29/29 | 22 |
| C · 单智能体 | 29/29 | 78 |
| D · 多智能体 | 29/29 | 110 |
| E · 混合路由 | 28/29 | 66 |

混合组有 16 题没有请求模型。与多智能体组相比，混合组少发了 **44 次请求**，Token 用量从 65,891 降至 45,366，也少通过了 **1 题**。单次规划组只发了 22 次请求就通过了全部 29 题。这批开发题在五轮实验中反复使用，结果无法代表实际客服场景的完成率。详见[五轮实测与失败记录](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/docs/V4Pro在线实验.md)。

[离线评测](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/docs/evaluation.md)使用 `FakeLLM`，另含一题模拟退款写入超时，共 30 题。混合组和多智能体组均通过 30 题，分别调用模拟模型 71 次和 115 次。在线和离线实验都使用合成订单与模拟履约，未接入真实支付或物流系统。
