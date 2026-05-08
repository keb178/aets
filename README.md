# AETS - AI Evolution Timeline System

AI 文明演化与工业智能知识系统

面向工程学习者的 AI 技术演化知识系统。从图灵测试到工业智能体，理解每项技术为什么出现、解决了什么问题、留下了什么新问题。

## 项目目标

- 展示 AI 从图灵测试到工业智能体的完整演化路径
- 帮助理解每项技术为什么出现、解决了什么、留下了什么
- 将 AI 课程知识点与技术发展史对应
- 成为工业 AI 学习者的知识地图

## 当前版本

**v0.1 — MVP 版本**

| 指标 | 数值 |
|------|------|
| AI 技术节点 | 46 个（6 大时代） |
| 演化关系边 | 30 条 |
| 课程映射条目 | 24 项 |
| 功能页面 | 6 个 |

版本代码位于 `versions/v0.1/`

## 技术栈

- **框架**: Next.js 16 + TypeScript
- **样式**: Tailwind CSS (v4)
- **图谱**: React Flow
- **数据**: 本地 JSON 文件（独立存储，可直接编辑）
- **部署**: 静态导出，支持 Vercel / Cloudflare Pages

## 项目结构

```
AETS/
├── data/               # 开发版数据（当前迭代）
├── src/                # 开发版源码
├── public/             # 静态资源
├── scripts/            # 数据生成脚本
├── versions/           # 版本快照（永不覆盖）
│   └── v0.1/          # MVP 初始版本
├── docs/               # 工程文档
│   ├── architecture/  # 架构文档
│   ├── prd/           # 产品需求文档
│   ├── roadmap/        # 发展路线图
│   ├── changelog/      # 变更日志
│   └── learning_notes/ # 学习记录
├── prompts/            # Prompt 工程资产
├── tests/              # 测试
├── obsidian_exports/   # Obsidian 笔记导出
├── README.md
├── LICENSE
└── .gitignore
```

## 页面功能

| 路由 | 功能 |
|------|------|
| `/` | Dashboard — 概览、统计、六大时代入口 |
| `/timeline` | 时间轴 — 横向滚动的 AI 技术时间线 |
| `/evolution` | 技术图谱 — 有向图展示技术演化关系 |
| `/course-mapping` | 课程映射 — 课程到技术节点的对照表 |
| `/node/[id]` | 节点详情 — 完整技术介绍 |
| `/study-log` | 学习记录 — 学习进度跟踪 |

## 快速启动

```bash
npm install
npx next dev
```

访问 http://localhost:3000

## 数据维护

数据文件位于根目录 `data/`（当前开发版）及 `versions/v0.1/data/`（版本快照），可直接编辑：

| 文件 | 说明 |
|------|------|
| `data/technology-nodes.json` | 46 个 AI 技术节点 |
| `data/evolution-edges.json` | 30 条技术演化关系 |
| `data/course-mapping.json` | 24 项课程知识映射 |
| `data/eras.json` | 6 个 AI 时代定义 |

## 版本管理

- `versions/v0.1` — 当前版本，不会覆盖
- 后续版本以 `v0.2`、`v1.0` 等命名
- 每个版本独立保存，支持回溯

## 后续规划

- **v0.2**: 节点内容深化、更多课程映射、体验优化
- **v1.0**: 学习路径生成器、LLM 问答集成、数据可视化
- **未来**: Obsidian 笔记接入、arXiv/GitHub 数据源、个人 Agent

## 许可证

MIT © 2026 Kuerbanjiang
