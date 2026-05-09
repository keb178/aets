# AI History Atlas - 系统架构设计

## 1. 技术栈

| 层 | 技术 | 说明 |
|---|---|---|
| 框架 | **Next.js 14 (App Router)** | 全栈框架，兼顾前端页面和服务端 API |
| 语言 | **TypeScript** | 全栈类型安全 |
| 样式 | **Tailwind CSS** | 原子化 CSS |
| UI 组件 | **shadcn/ui** | 基于 Radix UI 的可复用组件 |
| 数据库 | **SQLite (Prisma)** | 开发阶段，后续迁移到 PostgreSQL |
| ORM | **Prisma** | 类型安全的 ORM |
| 搜索 | **Prisma Full-Text Search** | MVP 阶段使用 SQLite FTS5 |

## 2. 项目目录结构

```
ai-history-atlas/
├── prisma/
│   ├── schema.prisma              # 数据库模型定义
│   └── seed.ts                    # 种子数据
├── public/
│   ├── favicon.ico
│   └── og-image.png
├── src/
│   ├── app/                       # Next.js App Router 页面
│   │   ├── layout.tsx             # 根布局（导航栏 + 页脚）
│   │   ├── page.tsx               # 首页
│   │   ├── timeline/
│   │   │   └── page.tsx           # 时间轴页面
│   │   ├── events/
│   │   │   └── [slug]/
│   │   │       └── page.tsx       # 事件详情页
│   │   ├── daily/
│   │   │   └── page.tsx           # 每日资讯页
│   │   ├── search/
│   │   │   └── page.tsx           # 搜索页面
│   │   ├── entities/
│   │   │   └── [type]/
│   │   │       └── [slug]/
│   │   │           └── page.tsx   # 实体详情页
│   │   ├── admin/
│   │   │   ├── page.tsx           # 后台首页
│   │   │   ├── events/
│   │   │   │   ├── page.tsx       # 事件列表管理
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx   # 新增事件
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx   # 编辑事件
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx
│   │   │   ├── news/
│   │   │   │   ├── page.tsx       # 资讯管理
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx
│   │   │   ├── sources/
│   │   │   │   ├── page.tsx       # 来源管理
│   │   │   │   └── new/
│   │   │   │       └── page.tsx
│   │   │   ├── tags/
│   │   │   │   ├── page.tsx       # 标签管理
│   │   │   │   └── new/
│   │   │   │       └── page.tsx
│   │   │   ├── entities/
│   │   │   │   ├── page.tsx       # 实体管理
│   │   │   │   └── new/
│   │   │   │       └── page.tsx
│   │   │   └── layout.tsx         # 后台布局
│   │   └── about/
│   │       └── page.tsx           # 关于页
│   ├── components/
│   │   ├── ui/                    # shadcn/ui 组件
│   │   ├── layout/
│   │   │   ├── navbar.tsx         # 导航栏
│   │   │   ├── footer.tsx         # 页脚
│   │   │   └── admin-sidebar.tsx  # 后台侧边栏
│   │   ├── timeline/
│   │   │   ├── timeline-event-card.tsx     # 事件卡片
│   │   │   ├── timeline-filters.tsx        # 筛选面板
│   │   │   └── timeline-year-section.tsx   # 年份分组
│   │   ├── event/
│   │   │   ├── event-detail.tsx            # 事件详情
│   │   │   ├── event-source-list.tsx       # 来源链接列表
│   │   │   ├── event-entity-list.tsx       # 相关实体
│   │   │   └── event-related-events.tsx    # 相关事件
│   │   ├── daily/
│   │   │   ├── daily-news-card.tsx         # 资讯卡片
│   │   │   └── daily-filters.tsx           # 资讯筛选
│   │   ├── search/
│   │   │   ├── search-bar.tsx              # 搜索框
│   │   │   └── search-results.tsx          # 搜索结果
│   │   └── shared/
│   │       ├── tag-badge.tsx               # 标签徽章
│   │       ├── entity-link.tsx             # 实体链接
│   │       ├── source-link.tsx             # 来源链接
│   │       ├── importance-badge.tsx        # 重要程度
│   │       └── status-badge.tsx            # 状态徽章
│   ├── lib/
│   │   ├── prisma.ts              # Prisma 客户端单例
│   │   ├── utils.ts               # 通用工具函数
│   │   ├── constants.ts           # 常量（事件类型、实体类型等）
│   │   └── search.ts              # 搜索工具函数
│   └── types/
│       └── index.ts               # TypeScript 类型定义
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 3. Prisma Schema 设计

详见 `prisma/schema.prisma` 文件。

### 核心模型关系

```
Event ──< EventSource >── Source
  │                          │
  ├──< EventEntity >──┐     │
  │                    │     │
  ├──< EventTag >──┐  │     │
  │                │  │     │
  │           Entity  │     │
  │                   │     │
  └─ DailyNews ──< NewsTag >── Tag
```

## 4. 页面路由设计

| 路由 | 页面 | 类型 | 权限 |
|------|------|------|------|
| `/` | 首页 | 公开 | - |
| `/timeline` | 时间轴 | 公开 | - |
| `/events/[slug]` | 事件详情 | 公开 | - |
| `/daily` | 每日资讯 | 公开 | - |
| `/search` | 搜索 | 公开 | - |
| `/entities/[type]/[slug]` | 实体详情 | 公开 | - |
| `/about` | 关于 | 公开 | - |
| `/admin` | 后台首页 | 公开(MVP) | - |
| `/admin/events` | 事件管理 | 公开(MVP) | - |
| `/admin/events/new` | 新增事件 | 公开(MVP) | - |
| `/admin/events/[id]/edit` | 编辑事件 | 公开(MVP) | - |
| `/admin/news` | 资讯管理 | 公开(MVP) | - |
| `/admin/news/new` | 新增资讯 | 公开(MVP) | - |
| `/admin/news/[id]/edit` | 编辑资讯 | 公开(MVP) | - |
| `/admin/sources` | 来源管理 | 公开(MVP) | - |
| `/admin/tags` | 标签管理 | 公开(MVP) | - |
| `/admin/entities` | 实体管理 | 公开(MVP) | - |

## 5. API 路由设计

### 事件 (Events)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/events` | 事件列表（支持分页、筛选、排序、搜索） |
| GET | `/api/events/[id]` | 事件详情 |
| POST | `/api/events` | 创建事件 |
| PUT | `/api/events/[id]` | 更新事件 |
| DELETE | `/api/events/[id]` | 删除事件 |
| GET | `/api/events/[id]/sources` | 事件的来源链接 |
| GET | `/api/events/[id]/entities` | 事件的相关实体 |

### 每日资讯 (News)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/news` | 资讯列表（支持分页、筛选） |
| GET | `/api/news/[id]` | 资讯详情 |
| POST | `/api/news` | 创建资讯 |
| PUT | `/api/news/[id]` | 更新资讯 |
| DELETE | `/api/news/[id]` | 删除资讯 |
| POST | `/api/news/[id]/convert-to-event` | 资讯转为事件 |

### 来源 (Sources)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/sources` | 来源列表 |
| POST | `/api/sources` | 创建来源 |
| PUT | `/api/sources/[id]` | 更新来源 |
| DELETE | `/api/sources/[id]` | 删除来源 |

### 标签 (Tags)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/tags` | 标签列表 |
| POST | `/api/tags` | 创建标签 |
| PUT | `/api/tags/[id]` | 更新标签 |
| DELETE | `/api/tags/[id]` | 删除标签 |

### 实体 (Entities)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/entities` | 实体列表 |
| GET | `/api/entities/[id]` | 实体详情（含关联事件） |
| POST | `/api/entities` | 创建实体 |
| PUT | `/api/entities/[id]` | 更新实体 |
| DELETE | `/api/entities/[id]` | 删除实体 |

### 搜索 (Search)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/search` | 全局搜索（参数：q, type, page, limit） |

### 统计 (Stats)
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/stats` | 后台概览统计数据 |

## 6. 任务列表（按实现顺序）

### 第一阶段：项目初始化与基础设施
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 1 | 初始化 Next.js 项目，安装依赖 | - | package.json, tsconfig.json |
| 2 | 配置 Tailwind CSS + shadcn/ui | 1 | tailwind.config.ts, globals.css |
| 3 | 定义 Prisma Schema | 1 | prisma/schema.prisma |
| 4 | 创建 Prisma 客户端单例 | 3 | src/lib/prisma.ts |
| 5 | 创建通用工具函数和常量 | 1 | src/lib/utils.ts, constants.ts, src/types/index.ts |
| 6 | 添加种子数据 | 3,4 | prisma/seed.ts |

### 第二阶段：基础布局与导航
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 7 | 根布局 + 导航栏 + 页脚 | 2 | src/app/layout.tsx, src/components/layout/navbar.tsx, footer.tsx |
| 8 | shadcn/ui 核心组件注册 | 2 | src/components/ui/ (button, card, badge, input, select, etc.) |

### 第三阶段：首页
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 9 | 首页 Hero 区域 + 搜索框 | 7,8 | src/app/page.tsx |
| 10 | 首页重要事件推荐 + 最新资讯 | 9 | |
| 11 | 首页热门分类入口 + 热门实体 | 9 | |

### 第四阶段：时间轴页面
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 12 | 时间轴筛选面板组件 | 7,8 | src/components/timeline/timeline-filters.tsx |
| 13 | 事件卡片组件 | 7,8 | src/components/timeline/timeline-event-card.tsx |
| 14 | 时间轴页面（年份分组 + 筛选逻辑） | 12,13 | src/app/timeline/page.tsx |
| 15 | API: GET /api/events（含筛选、分页） | 3,4 | src/app/api/events/route.ts |

### 第五阶段：事件详情页
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 16 | API: GET /api/events/[id] | 3,4 | src/app/api/events/[id]/route.ts |
| 17 | 来源链接列表组件 | 7,8 | src/components/event/event-source-list.tsx |
| 18 | 相关实体列表组件 | 7,8 | src/components/event/event-entity-list.tsx |
| 19 | 事件详情页 | 16,17,18 | src/app/events/[slug]/page.tsx |

### 第六阶段：搜索功能
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 20 | API: GET /api/search | 3,4 | src/app/api/search/route.ts |
| 21 | 搜索组件 | 20,8 | src/components/search/search-bar.tsx, search-results.tsx |
| 22 | 搜索页面 | 20,21 | src/app/search/page.tsx |

### 第七阶段：每日资讯页
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 23 | API: GET /api/news | 3,4 | src/app/api/news/route.ts |
| 24 | 资讯卡片 + 筛选组件 | 23,8 | src/components/daily/daily-news-card.tsx, daily-filters.tsx |
| 25 | 每日资讯页面 | 23,24 | src/app/daily/page.tsx |

### 第八阶段：实体详情页
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 26 | API: GET /api/entities/[id] | 3,4 | src/app/api/entities/[id]/route.ts |
| 27 | 实体详情页面 | 26,7 | src/app/entities/[type]/[slug]/page.tsx |

### 第九阶段：后台管理系统
| # | 任务 | 依赖 | 文件 |
|---|------|------|------|
| 28 | 后台布局 + 侧边栏 | 7,8 | src/app/admin/layout.tsx |
| 29 | 后台首页（概览统计） | 28 | src/app/admin/page.tsx |
| 30 | 事件管理 CRUD（列表+新增+编辑+删除） | 28,15,16 | src/app/admin/events/ |
| 31 | 资讯管理 CRUD | 28,23 | src/app/admin/news/ |
| 32 | 来源管理 CRUD | 28 | src/app/admin/sources/ |
| 33 | 标签管理 CRUD | 28 | src/app/admin/tags/ |
| 34 | 实体管理 CRUD | 28,26 | src/app/admin/entities/ |
| 35 | 资讯转事件功能 | 31 | API + UI |

## 7. 依赖包列表

### 核心依赖
- `next@14` - Next.js 框架
- `react@18` / `react-dom@18` - React
- `typescript` - TypeScript
- `@prisma/client` - Prisma 客户端
- `prisma` - Prisma CLI（devDependency）

### UI 与样式
- `tailwindcss` - Tailwind CSS
- `postcss` / `autoprefixer` - PostCSS
- `lucide-react` - 图标库
- `class-variance-authority` - 组件变体管理
- `clsx` / `tailwind-merge` - 样式合并工具
- `@radix-ui/*` - Radix UI 无头组件
- `next-themes` - 主题切换

### shadcn/ui 组件
- `@radix-ui/react-dialog`
- `@radix-ui/react-dropdown-menu`
- `@radix-ui/react-select`
- `@radix-ui/react-tabs`
- `@radix-ui/react-slot`
- `@radix-ui/react-toast`
- `@radix-ui/react-label`
- `@radix-ui/react-checkbox`
- `@radix-ui/react-separator`

### 工具
- `date-fns` - 日期处理
- `zod` - 数据验证
- `slugify` - URL slug 生成

## 8. 共享知识（跨文件约定）

### 命名规范
- 文件名：kebab-case（`event-source-list.tsx`）
- 组件名：PascalCase（`EventSourceList`）
- 函数/变量：camelCase
- 类型/接口：PascalCase，`I` 前缀可选
- 数据库字段：snake_case（Prisma 自动转换）

### 数据流
- 页面组件使用 Server Component 获取初始数据
- 交互式筛选/搜索使用 Client Component + URL Search Params
- API 路由统一返回 `{ data, error, pagination }` 格式
- 所有列表 API 支持 `page`, `limit`, `search`, `sortBy`, `sortOrder` 参数

### 通用返回格式
```typescript
interface ApiResponse<T> {
  data: T;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

### 颜色主题
- 使用 Tailwind CSS 默认色板 + shadcn/ui 主题变量
- 支持亮色/暗色模式（next-themes）
- 科技感强调色：蓝色系 (`blue-500`/`blue-600`)
- 时间轴线条：`border-l-2 border-blue-200 dark:border-blue-800`

## 9. 待明确事项

1. **关于页内容** - 待补充网站介绍文案
2. **SEO 元数据** - 每个页面的 title/description 待确定
3. **后台管理后续认证方案** - MVP 暂不实现，后续可加 NextAuth.js
4. **种子数据完整度** - 需要确定首批预置数据量
