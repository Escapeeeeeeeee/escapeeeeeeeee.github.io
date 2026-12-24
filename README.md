# Escapeeeeeeeee · AI 应用、智能体与机器学习

[个人技术作品集](https://escapeeeeeeeee.github.io/)，使用 Astro、TypeScript 和 Markdown 生成静态页面。五个项目涵盖售后工单处理、专利检索、图学习、中文自然语言处理和多客户端网络通信。

## 浏览项目

| 作品 | 核心内容 | 公开材料 |
| --- | --- | --- |
| [基于混合智能体架构的电商售后工单处理系统](https://escapeeeeeeeee.github.io/projects/ticketflow-agent/) | 分派物流、售后与投诉调查，结合人工审批和额度预占，对照五种处理策略 | [源码](https://github.com/Escapeeeeeeeee/ticketflow-agent) · [模型实测](https://github.com/Escapeeeeeeeee/ticketflow-agent/blob/main/docs/V4Pro在线实验.md) |
| [PatentMind 专利检索与智能分析 Agent](https://escapeeeeeeeee.github.io/projects/patentmind-agent/) | Agent 任务路由、工具调用、权利要求比对与引文核验 | [源码与运行说明](https://github.com/Escapeeeeeeeee/patentmind-agent) |
| [HGPA-OD 电影口碑预测](https://escapeeeeeeeee.github.io/projects/hgpa-od/) | 观点动力学、异质图消息传递与路径注意力，五折交叉验证中 MAE 较最优基准降低 28.69% | [可视化](https://escapeeeeeeeee.github.io/hgpa-od/) · [展示仓库](https://github.com/Escapeeeeeeeee/hgpa-od) |
| [中文谣言识别](https://escapeeeeeeeee.github.io/projects/bert-lstm-rumor-detection/) | BERT、BiLSTM 与注意力池化，复核原始混淆矩阵及跨集合重复文本 | [源码与离线测试](https://github.com/Escapeeeeeeeee/bert-lstm-rumor-detection) |
| [局域网加密通信系统](https://escapeeeeeeeee.github.io/projects/encrypted-lan-chat/) | RSA / ECIES 非对称加密、SHA-256 完整性校验、DSA 签名与 TCP 广播 | [源码与运行说明](https://github.com/Escapeeeeeeeee/encrypted-lan-chat) |

HGPA-OD 是我基于真实跨平台数据完成的本科毕业设计。论文尚未发表，目前公开摘要、模型架构图和交互演示。研究指标来自论文摘要，演示使用虚构算例。论文全文、研究源码、原始数据和模型权重暂不公开。

## 本地开发

使用 Node.js 24 和 npm 11。在仓库根目录安装锁定版本的依赖，再启动开发服务。

```powershell
npm.cmd ci
npm.cmd run dev
```

打开终端显示的本地地址。准备发布时，运行 `npm.cmd run build` 生成 `dist/`，然后用 `npm.cmd run preview` 核对成品。构建无须数据库或 API 密钥。

演示站由独立仓库托管。主站引用的 `/hgpa-od/` 由同一域名下的项目站提供。本地预览时开发服务器将这个路径转到本机的 4173 端口。若只启动主站，可直接用上面的公开演示链接。

## 内容维护

| 内容 | 位置 |
| --- | --- |
| 昵称、介绍、联系方式和实验入口 | `src/data/profile.ts` |
| 项目说明、状态与可用链接 | `src/content/projects/*.md` |
| 技术笔记 | `src/content/blog/*.md` |
| 字段类型和校验 | `src/content.config.ts` |
| 列表与排序 | `src/lib/content.ts` |
| 首页、项目详情、笔记路由 | `src/pages/` |
| 通用导航、主题与分享信息 | `src/layouts/Base.astro` |
| 电商售后工单的五组策略对照，含四张离线样例和其中三张的 DeepSeek V4 Pro 实测 | `src/data/ticketflow.json`、`src/components/TicketComparison.astro` |
| 研究详情页的有界信任示例 | `src/components/Trust.astro` |
| 纯色首页与可切换摘要的列表 | `src/pages/index.astro` |
| 阅读布局、目录 | `src/components/Article.astro` |
| 颜色、字体、响应式规则 | `src/styles/global.css` |
| 图片和图标 | `public/` |

新增内容时使用稳定的英文文件名，以小写字母、数字和短横线为主。设置 `published: true` 才会生成可浏览的条目。未生成的 Markdown 仍可能出现在公开仓库中，请把私人材料和待确认的草稿保存在仓库外。博客中出现第一篇文章后，再启动一次开发服务即可显示笔记入口。

## 部署

用户站以 GitHub Pages 为目标，站点根路径为 `/`。主站构建产物不包含毕业设计演示，请勿创建同名的 `public/hgpa-od/` 或主站页面。详细步骤见 [Astro 的 GitHub Pages 部署指南](https://docs.astro.build/en/guides/deploy/github/)。
