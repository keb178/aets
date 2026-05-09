// ─── 事件类型 ──────────────────────────────────────────────────
export const EVENT_TYPES = [
  { value: "theory", label: "理论提出" },
  { value: "paper", label: "论文发布" },
  { value: "model_release", label: "模型发布" },
  { value: "product_launch", label: "产品发布" },
  { value: "company_founded", label: "公司成立" },
  { value: "breakthrough", label: "技术突破" },
  { value: "open_source", label: "开源项目" },
  { value: "tool_launch", label: "工具发布" },
  { value: "news", label: "新闻事件" },
  { value: "policy", label: "政策法规" },
  { value: "funding", label: "融资事件" },
  { value: "security", label: "安全事件" },
  { value: "forum_discussion", label: "论坛讨论" },
  { value: "controversy", label: "行业争议" },
] as const;

export type EventType = (typeof EVENT_TYPES)[number]["value"];

// ─── 事件状态 ──────────────────────────────────────────────────
export const EVENT_STATUSES = [
  { value: "draft", label: "草稿" },
  { value: "pending_review", label: "待审核" },
  { value: "published", label: "已发布" },
  { value: "archived", label: "已归档" },
  { value: "rejected", label: "已拒绝" },
] as const;

export type EventStatus = (typeof EVENT_STATUSES)[number]["value"];

// ─── 实体类型 ──────────────────────────────────────────────────
export const ENTITY_TYPES = [
  { value: "person", label: "人物" },
  { value: "company", label: "公司" },
  { value: "organization", label: "机构" },
  { value: "paper", label: "论文" },
  { value: "model", label: "模型" },
  { value: "tool", label: "工具" },
  { value: "github_project", label: "GitHub 项目" },
  { value: "dataset", label: "数据集" },
  { value: "concept", label: "技术概念" },
] as const;

export type EntityType = (typeof ENTITY_TYPES)[number]["value"];

// ─── 来源类型 ──────────────────────────────────────────────────
export const SOURCE_TYPES = [
  { value: "paper", label: "论文" },
  { value: "github", label: "GitHub" },
  { value: "x", label: "X (Twitter)" },
  { value: "news", label: "新闻" },
  { value: "blog", label: "博客" },
  { value: "forum", label: "论坛" },
  { value: "official_blog", label: "官方博客" },
  { value: "video", label: "视频" },
  { value: "company_announcement", label: "公司公告" },
  { value: "documentation", label: "文档" },
  { value: "other", label: "其他" },
] as const;

export type SourceType = (typeof SOURCE_TYPES)[number]["value"];

// ─── 来源关联类型 ──────────────────────────────────────────────
export const SOURCE_RELATION_TYPES = [
  { value: "primary_source", label: "主要来源" },
  { value: "supporting_source", label: "辅助来源" },
  { value: "discussion", label: "讨论" },
  { value: "implementation", label: "实现" },
  { value: "analysis", label: "分析" },
  { value: "news_report", label: "新闻报道" },
  { value: "official_announcement", label: "官方公告" },
] as const;

// ─── 实体关联类型 ──────────────────────────────────────────────
export const ENTITY_RELATION_TYPES = [
  { value: "author", label: "作者" },
  { value: "creator", label: "创造者" },
  { value: "company", label: "公司" },
  { value: "publisher", label: "发布方" },
  { value: "related_model", label: "相关模型" },
  { value: "related_tool", label: "相关工具" },
  { value: "related_paper", label: "相关论文" },
  { value: "influenced_by", label: "受其影响" },
  { value: "influenced", label: "影响他人" },
  { value: "mentioned", label: "提及" },
] as const;

// ─── 资讯类型 ──────────────────────────────────────────────────
export const NEWS_CATEGORIES = [
  { value: "news", label: "AI 新闻" },
  { value: "paper", label: "论文" },
  { value: "github", label: "GitHub 项目" },
  { value: "model_release", label: "模型发布" },
  { value: "tool_launch", label: "工具发布" },
  { value: "company_announcement", label: "公司公告" },
  { value: "blog", label: "官方博客" },
  { value: "x_discussion", label: "X 热门讨论" },
  { value: "hacker_news", label: "Hacker News" },
  { value: "reddit", label: "Reddit" },
  { value: "funding", label: "投融资事件" },
  { value: "policy", label: "政策法规" },
  { value: "security", label: "安全事件" },
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number]["value"];

// ─── 资讯状态 ──────────────────────────────────────────────────
export const NEWS_STATUSES = [
  { value: "pending", label: "待审核" },
  { value: "published", label: "已发布" },
  { value: "archived", label: "已归档" },
  { value: "duplicate", label: "重复" },
] as const;

export type NewsStatus = (typeof NEWS_STATUSES)[number]["value"];

// ─── 热门标签列表 ──────────────────────────────────────────────
export const POPULAR_TAGS = [
  "LLM",
  "Transformer",
  "AI Agent",
  "Multimodal",
  "Computer Vision",
  "Reinforcement Learning",
  "AI Coding",
  "Open Source",
  "AI Safety",
  "Robotics",
  "Speech AI",
  "Image Generation",
  "Video Generation",
  "OpenAI",
  "Google",
  "Meta",
  "Anthropic",
  "DeepMind",
  "NVIDIA",
];

// ─── 热门分类 ──────────────────────────────────────────────────
export const POPULAR_CATEGORIES = [
  { slug: "llm", label: "大语言模型", icon: "MessagesSquare" },
  { slug: "computer-vision", label: "计算机视觉", icon: "Image" },
  { slug: "reinforcement-learning", label: "强化学习", icon: "Brain" },
  { slug: "ai-agent", label: "AI Agent", icon: "Bot" },
  { slug: "multimodal", label: "多模态", icon: "PanelTop" },
  { slug: "ai-coding", label: "AI Coding", icon: "Code" },
  { slug: "open-source", label: "开源模型", icon: "GitFork" },
  { slug: "ai-safety", label: "AI 安全", icon: "Shield" },
];

// ─── 热门实体 ──────────────────────────────────────────────────
export const POPULAR_ENTITIES = [
  "OpenAI",
  "Google DeepMind",
  "Meta AI",
  "Anthropic",
  "NVIDIA",
  "Transformer",
  "GPT",
  "LLaMA",
];

// ─── 分页 ──────────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 20;
export const ADMIN_PAGE_SIZE = 50;
