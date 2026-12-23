# Escapeeeeeeeee · 机器学习与软件工程

[个人技术作品集](https://escapeeeeeeeee.github.io/)，使用 Astro、TypeScript 和 Markdown 生成静态页面。项目涵盖专利检索、图学习、中文自然语言处理和多客户端网络通信。

## 浏览项目

| 作品 | 核心内容 | 公开材料 |
| --- | --- | --- |
| [PatentMind 专利检索与智能分析 Agent](https://escapeeeeeeeee.github.io/projects/patentmind-agent/) | 本地全文检索、工具调用、权利要求比对与证据核验 | [源码与运行说明](https://github.com/Escapeeeeeeeee/patentmind-agent) |
| [HGPA-OD 电影口碑预测](https://escapeeeeeeeee.github.io/projects/hgpa-od/) | 观点动力学、异质图消息传递与路径注意力 | [可视化](https://escapeeeeeeeee.github.io/hgpa-od/) · [展示仓库](https://github.com/Escapeeeeeeeee/hgpa-od) |
| [中文谣言识别](https://escapeeeeeeeee.github.io/projects/bert-lstm-rumor-detection/) | 标签审计、BERT、BiLSTM 与分类评估 | [源码与离线测试](https://github.com/Escapeeeeeeeee/bert-lstm-rumor-detection) |
| [多客户端局域网聊天](https://escapeeeeeeeee.github.io/projects/encrypted-lan-chat/) | Java 21、Swing、虚拟线程与 TCP 会话管理 | [源码与运行说明](https://github.com/Escapeeeeeeeee/encrypted-lan-chat) |

HGPA-OD 是已基于真实数据完成的本科毕业设计。因论文尚未发表，目前仅公开可视化，示例数据均为虚构。论文、研究源码、数据、权重和实验结果未上传。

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
| 研究详情页的有界信任示例 | `src/components/Trust.astro` |
| 纯色首页与可切换摘要的列表 | `src/pages/index.astro` |
| 阅读布局、目录 | `src/components/Article.astro` |
| 颜色、字体、响应式规则 | `src/styles/global.css` |
| 图片和图标 | `public/` |

新增内容时使用稳定的英文文件名，以小写字母、数字和短横线为主。设置 `published: true` 才会生成可浏览的条目。未生成的 Markdown 仍可能出现在公开仓库中，请把私人材料和待确认的草稿保存在仓库外。博客中出现第一篇文章后，再启动一次开发服务即可显示笔记入口。

## 部署

用户站以 GitHub Pages 为目标，站点根路径为 `/`。主站构建产物不包含毕业设计演示，请勿创建同名的 `public/hgpa-od/` 或主站页面。详细步骤见 [Astro 的 GitHub Pages 部署指南](https://docs.astro.build/en/guides/deploy/github/)。
