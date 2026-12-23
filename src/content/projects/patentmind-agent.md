---
title: 专利检索与智能分析 Agent
shortTitle: PatentMind
category: AI 应用开发
brief: 让 Agent 根据任务选择检索与回读工具，逐项比对技术特征，再由程序核验引文和项号。
summary: PatentMind 是一款面向专利分析的 Windows 桌面应用。它把大模型的工具调用与逐条引文核验结合起来，让读者能从技术比对表追溯到相应的文献和权利要求。
tags: [Python, LLM, Tool Calling, RAG, SQLite FTS5]
status: developing
published: true
featured: true
order: 1
code: https://github.com/Escapeeeeeeeee/patentmind-agent
---

## 系统架构

做专利比对时，两份材料都提到「防滑条」，并不代表它们把这个特征写在了同一个位置。要把差异讲清楚，模型得先找到文献，再读到正确的章节。程序还得能检查模型引用的那句话是否真的存在。

我把这条工作流程分成三部分，分别处理任务范围、工具选择和结果核验。

| 模块 | 设计与职责 |
| --- | --- |
| [任务路由](https://github.com/Escapeeeeeeeee/patentmind-agent/blob/main/orchestrator.py) | 根据用户问题、附件和资料范围判断任务。只比对两份指定附件时，直接进入分析流程，省去检索规划。 |
| [工具规划](https://github.com/Escapeeeeeeeee/patentmind-agent/blob/main/agent.py) | DeepSeek 根据本轮工具定义生成调用请求。应用校验参数、执行工具，再把结果交给模型决定下一步。 |
| [证据引擎](https://github.com/Escapeeeeeeeee/patentmind-agent/blob/main/engine.py) | 将模型提出的特征对应关系拆成逐行记录，检查原文、项号和文献来源，保留证据缺口及复核异议。 |

文档入库时，解析器保留权利要求的编号、字符位置和前项引用。检索层用 SQLite FTS5 和 BM25 对不同字段加权排序。全文命中不足时，可用本地 ONNX 向量索引补充候选。

## 模型怎样完成一次比对

> 从本地专利库查找阅读架，比较托板的连接方式和防滑设计。

以下用两份虚构材料展示一种可能的调用过程。模型每轮看到的工具会随检索结果变化。

1. **查找候选。** 模型调用 `patent_database_search` 搜索「阅读架」。应用返回文献 ID、标题等有限字段，完整文档留在资料库里。
2. **按需回读。** 拿到候选 ID 后，模型可以调用 `patent_reread`，按文献、字段和起始位置读取片段。第一份材料的第 2 项权利要求明确写了防滑条，第二份只在说明书提到它。
3. **提交分析。** 模型通过 `route` 将任务交给比对流程。程序要求对照文献的引文能在权利要求中逐字定位。若把第二份材料的说明书当成权利要求，这条对应关系就无法通过检查。
4. **保留异议。** 程序按需补读原文，再由同一模型在独立请求中复核。最终报告保留可以回查的引文和仍需人工判断的部分。

## 哪些工具可以调用

应用注册了 **24 项业务工具**。通用规划器根据任务意图、资料范围和已有候选，从以下 **7 种业务工具**中筛选当前可用的子集。

| 目标 | 工具 |
| --- | --- |
| 搜索本地库 | `patent_database_search` |
| 回读指定字段或片段 | `patent_reread` |
| 检查文献库统计和重复记录 | `patent_library_review` |
| 按检索式找专利、按公开号读取详情 | `patent_search`、`patent_fetch` |
| 补充网页或标准资料 | `web_search`、`standard_search` |

另外三个控制接口分别用于查看工具目录（`skill_catalog`）、查询调用历史（`tool_history`）和转交任务（`route`）。它们不计入 24 项业务工具。

其余工具覆盖 PDF 解析、OCR、归一化、去重、语义检索、特征对照、引文核验与报告导出等环节。可在[完整工具目录](https://github.com/Escapeeeeeeeee/patentmind-agent#工具目录)查看每个接口的职责和参数。

## 如何验证执行过程

通用规划最多进行四轮。每次调用前，应用先检查工具名称、参数格式和文献范围，拦截相同参数的重复请求。任务记录保存调用摘要、状态和耗时，便于回看模型选了什么工具、实际执行到了哪一步。

[离线测试](https://github.com/Escapeeeeeeeee/patentmind-agent/tree/main/tests)使用临时资料库和模拟模型响应，覆盖工具越界、引文不匹配、复核中断等情况。引文能定位，只说明文字在原文中存在。两种技术特征是否等价，仍需结合上下文判断。

[运行示例与数据说明](https://github.com/Escapeeeeeeeee/patentmind-agent#快速体验)提供了两份虚构文档，可用于检验上述差异。启用外部模型时，选中的资料片段可能随请求发出。
