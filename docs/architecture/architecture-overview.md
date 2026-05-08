# AETS 架构总览

## 设计原则

1. **数据与视图分离** — 所有内容数据存储在 `data/*.json` 中，组件只负责渲染
2. **无后端依赖** — 静态数据 + 静态页面，可直接部署到 Vercel/Cloudflare Pages
3. **可扩展性** — 数据结构预留了 `futureExtension` 等扩展字段
4. **版本管理** — 每个版本保存在 `versions/` 目录下，不会覆盖

## 数据流

```
data/*.json  →  src/types/index.ts  →  src/lib/data.ts  →  src/app/*/page.tsx
（静态数据）     （类型定义）            （数据加载层）        （页面组件）
```

## 页面结构

| 路由 | 页面 | 功能 |
|------|------|------|
| `/` | Dashboard | 项目概览、6 大时代入口 |
| `/timeline` | 时间轴 | 横向滚动 AI 技术时间线 |
| `/evolution` | 技术图谱 | React Flow 有向图 |
| `/course-mapping` | 课程映射 | 课程与 AI 节点对照表 |
| `/node/[id]` | 节点详情 | 单节点完整说明 |
| `/study-log` | 学习记录 | localStorage 学习进度 |

## 技术选型

- **Next.js 16** — 静态生成 + 按需渲染
- **TypeScript** — 类型安全
- **Tailwind CSS v4** — 工业风 UI
- **React Flow** — 有向图可视化

## 后续扩展

- 接入 LLM API 需要：在 `src/lib/` 中添加 API 客户端
- 新增课程内容：编辑 `data/course-mapping.json`
- 新增技术节点：编辑 `data/technology-nodes.json`
- Obsidian 集成：使用 `obsidian_exports/` 目录
