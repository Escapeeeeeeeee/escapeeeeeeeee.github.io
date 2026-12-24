---
title: TicketFlow Agent
shortTitle: 电商售后工单系统
projectLabel: 混合智能体工作流
brief: 根据电商售后工单的诉求，按需调度物流、售后与投诉智能体。退款申请经人工审批后，在同一事务中复核并预占额度。
summary: 一张工单可能同时涉及分包配送、商品破损和退款申请。TicketFlow 根据调查目标选择规则、单智能体或多智能体协作，让客服在同一界面核对证据、审批方案并回放执行过程。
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

在这次模拟中，物流记录显示两件已签收、一件仍在运输。订单里有无线耳机、充电器和手机支架，留言没有说明损坏的是哪一件。系统先答复包裹进度，再追问商品与数量，工单保留在「待补充」状态。

<figure>
  <a href="/images/ticketflow.png" target="_blank" rel="noopener" aria-label="查看 TicketFlow 工单工作台原图">
    <img src="/images/ticketflow.png" width="1440" height="1101" alt="工作台同时显示订单明细、工单对话和物流与售后两条子任务的执行轨迹" />
  </a>
  <figcaption>合成订单 TF10003 · 右侧显示监督者计划和并行子任务，点击查看原图</figcaption>
</figure>

## 任务路由与工具调用

服务端先核对订单归属和请求范围。普通查件只需读取订单和包裹状态，规则可以直接处理。单领域调查由一个智能体根据已有证据选择下一次查询。开启混合路由后，跨领域工单由 [LangGraph 监督者](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/app/agent/graphs.py)核对任务计划，按目标并行分派调查。

| 调查范围 | 可调用的工具 |
| --- | --- |
| 共享订单信息 | `get_order` |
| 物流调查 | `get_logistics` |
| 售后分析 | `get_order_items`、`get_after_sales_policy`、`check_eligibility` |
| 投诉核查 | `get_ticket_history` |

[六个工具](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/app/agent/tools.py)只允许读取本单事实或试算资格。上面的工单实际产生七次工具调用，其中三次用于逐件试算。消费者补充或修改诉求后，后台用工单版本识别已过期的调查结果。

## 并发退款与额度预占

同一笔订单还可退 100 元，两张工单各申请 80 元。分别生成方案时两笔都满足额度限制，审批提交时余额可能已经改变。

消费者确认后，客服审核绑定到具体方案。[业务服务](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/app/actions.py)在 MySQL 事务中锁定订单和商品明细，重新检查订单版本、政策、时效与余额。[并发测试](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/backend/tests/test_mysql_workflows.py)中只有一笔成功预占 80 元，另一份方案失效并返回追问。

如果申请已经登记但响应超时，后台按原操作编号查证。查不到确定结果时，保留预占并交由人工处理。审批进程重启后，LangGraph 从检查点恢复执行位置，最终决定仍从 MySQL 读取。

## 协作带来的调用开销

在 30 条合成开发对话上，混合路由只对 6 条工单启用多智能体，合计发起 **71 次模拟模型调用**。多智能体组发起 115 次，两组均通过 30 条。单次规划组同样全部通过，调用 23 次。当前样本能反映调用开销差异，尚不足以说明哪种策略的实际客服效果更好。

评测使用 `FakeLLM` 和合成业务数据。五组常规对照加两组等预算复跑，共执行 210 次流程。判定依据包括应有的答复、追问、拒绝和人工接管。测试没有连接真实支付、物流或外部模型服务。详见[评测设计与失败分析](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/docs/evaluation.md)。
