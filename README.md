# AI History Atlas

> AI 发展史地图 — 系统化展示人工智能发展历史的交互式知识平台

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Prisma](https://img.shields.io/badge/Prisma-6.6-2D3748?logo=prisma)](https://www.prisma.io)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 简介

AI 发展信息分散在论文、GitHub、社交媒体和新闻网站中。AI History Atlas 提供一个**结构化、可搜索、持续更新**的平台，一站式浏览 AI 发展史上的重要事件、人物、模型、公司和每日动态。

### 核心功能

- **🏠 首页** — 精选事件 + 热门分类 + 最新 AI 资讯
- **🗺️ AI 知识探索图谱** — SVG 交互式时间轴，支持缩放拖拽、悬停预览
- **📅 事件详情** — 背景、影响、关联实体和来源链接
- **👥 实体浏览** — 人物、公司、模型、工具、论文分类查看
- **📰 每日资讯** — 多源 AI 动态聚合（论文、GitHub、社交媒体）
- **🔍 全文搜索** — 跨事件、资讯、实体搜索
- **🌙 暗色模式** — 支持亮色/暗色/跟随系统
- **🛠 管理后台** — CRUD 管理事件、资讯、标签、来源

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | Next.js 16 (App Router + Turbopack) |
| 语言 | TypeScript 5 |
| 样式 | Tailwind CSS v4 |
| 数据库 | SQLite (开发) / PostgreSQL (生产) |
| ORM | Prisma 6.6 |
| 可视化 | SVG + Framer Motion |
| 图标 | lucide-react v1.14 |

---

## 快速开始

### 前提条件

- Node.js >= 22
- npm >= 10

### 安装

```bash
git clone https://github.com/keb178/aets.git
cd aets

npm install

echo DATABASE_URL="file:./dev.db" > .env

npx prisma db push

npm run seed

npm run dev
```

浏览器打开 **http://localhost:3000**

### 可用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产构建 |
| `npm start` | 启动生产服务 |
| `npm run lint` | 代码检查 |
| `npm run seed` | 填充种子数据 |
| `npm run db:reset` | 重置数据库 |

---

## 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── page.tsx            # 首页
│   ├── layout.tsx          # 根布局
│   ├── globals.css         # 全局样式 (Tailwind v4)
│   ├── timeline/           # AI 时间轴图谱
│   ├── daily/              # 每日 AI 资讯
│   ├── search/             # 全文搜索
│   ├── events/[slug]/      # 事件详情
│   ├── entities/[type]/    # 实体列表/详情
│   ├── about/              # 关于页面
│   ├── admin/              # 管理后台
│   └── api/                # RESTful API
├── components/
│   ├── home/               # 首页组件
│   ├── layout/             # 布局 (导航/页脚/主题)
│   ├── shared/             # 共享组件
│   └── timeline/           # 时间轴图谱组件
├── lib/                    # 工具函数 & 常量
│   ├── prisma.ts           # Prisma 客户端
│   ├── constants.ts        # 枚举常量 (14种事件类型等)
│   └── utils.ts            # 工具函数
└── types/                  # TypeScript 类型定义
```

---

## 数据模型

9 张数据表，覆盖 AI 知识图谱的完整关系：

```
Event ──┬── EventTag ──── Tag
        ├── EventEntity ─ Entity
        ├── EventSource ─ Source
        └── DailyNews ──── NewsTag ── Tag
```

- **Event** — AI 历史事件 (理论提出、论文发布、模型发布等 14 种类型)
- **Entity** — AI 实体 (人物、公司、模型、工具、论文等 9 种类型)
- **Source** — 信息来源 (arXiv、GitHub、官方博客等 11 种类型)
- **DailyNews** — 每日 AI 资讯
- **Tag** — 标签系统

---

## 版本

| 版本 | 日期 | 说明 |
|------|------|------|
| v0.1.0 | 2026-05-09 | MVP 首次构建 |
| v0.1.1 | 2026-05-10 | 代码审查修复 + 时间轴交互增强 |

---

## License

MIT © 2026
