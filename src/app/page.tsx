import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { POPULAR_CATEGORIES } from "@/lib/constants";
import ImportanceBadge from "@/components/shared/importance-badge";
import { formatDateShort } from "@/lib/utils";
import HomeHero from "@/components/home/home-hero";
import HomeEventsTimeline from "@/components/home/home-events-timeline";
import {
  ArrowRight,
  Newspaper,
  MessagesSquare,
  Image,
  Brain,
  Bot,
  PanelTop,
  Code,
  GitFork,
  Shield,
  Star,
  User,
  Building2,
  Library,
  Cpu,
  Wrench,
} from "lucide-react";

export default async function HomePage() {
  const categoryIcons: Record<string, React.ElementType> = {
    MessagesSquare, Image, Brain, Bot, PanelTop, Code, GitFork, Shield,
  };

  const categoryGradients: Record<string, string> = {
    llm: "from-violet-500/20 via-violet-500/5 to-transparent",
    "computer-vision": "from-blue-500/20 via-blue-500/5 to-transparent",
    "reinforcement-learning": "from-amber-500/20 via-amber-500/5 to-transparent",
    "ai-agent": "from-emerald-500/20 via-emerald-500/5 to-transparent",
    multimodal: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    "ai-coding": "from-rose-500/20 via-rose-500/5 to-transparent",
    "open-source": "from-green-500/20 via-green-500/5 to-transparent",
    "ai-safety": "from-red-500/20 via-red-500/5 to-transparent",
  };

  const entityTypeCards = [
    { type: "person", label: "人物", icon: User, countLabel: "位", href: "/entities/person", color: "from-amber-500 to-orange-600" },
    { type: "company", label: "公司", icon: Building2, countLabel: "家", href: "/entities/company", color: "from-red-500 to-rose-600" },
    { type: "model", label: "模型", icon: Cpu, countLabel: "个", href: "/entities/model", color: "from-green-500 to-emerald-600" },
    { type: "tool", label: "工具", icon: Wrench, countLabel: "个", href: "/entities/tool", color: "from-cyan-500 to-teal-600" },
    { type: "paper", label: "论文", icon: Library, countLabel: "篇", href: "/entities/paper", color: "from-purple-500 to-violet-600" },
  ];

  function getCategoryIcon(slug: string) {
    const cat = POPULAR_CATEGORIES.find((c) => c.slug === slug);
    if (cat) {
      const IconComp = categoryIcons[cat.icon] || Star;
      return <IconComp className="h-5 w-5" />;
    }
    return <Star className="h-5 w-5" />;
  }

  const [featuredEvents, latestNews, stats, entityCounts] = await Promise.all([
    prisma.event.findMany({
      where: { isFeatured: true, status: "published" },
      include: {
        tags: { include: { tag: true } },
        entities: { include: { entity: true } },
      },
      orderBy: { eventDate: "desc" },
      take: 10,
    }),
    prisma.dailyNews.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
      take: 8,
    }),
    Promise.all([
      prisma.event.count({ where: { status: "published" } }),
      prisma.entity.count(),
      prisma.dailyNews.count({ where: { status: "published" } }),
    ]),
    Promise.all(
      entityTypeCards.map((c) =>
        prisma.entity.count({ where: { entityType: c.type } })
      )
    ),
  ]);

  const [eventCount, entityCount, newsCount] = stats;

  return (
    <div>
      {/* ─── Hero Section ─────────────────────────────────── */}
      <HomeHero
        eventCount={eventCount}
        entityCount={entityCount}
        newsCount={newsCount}
        entityCounts={entityTypeCards.map((c, i) => ({ label: c.label, count: entityCounts[i], countLabel: c.countLabel }))}
      />

      {/* ─── Stats Bar ────────────────────────────────────── */}
      <section className="border-b border-border bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {entityTypeCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.type}
                  href={card.href}
                  className="group flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:bg-card transition-all"
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color} text-white shadow-sm group-hover:scale-110 transition-transform`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-lg font-bold">{entityCounts[i]}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{card.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Featured Events Timeline ─────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full inline-block" />
              AI 发展大事记
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              人工智能发展历程中的里程碑事件
            </p>
          </div>
          <Link
            href="/timeline"
            className="group text-sm text-primary hover:underline inline-flex items-center gap-1"
          >
            查看全部事件 <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Visual Timeline */}
        <HomeEventsTimeline events={featuredEvents} />
      </section>

      {/* ─── Popular Categories ───────────────────────────── */}
      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <span className="w-1.5 h-6 bg-primary rounded-full inline-block" />
                热门分类
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                按技术领域浏览 AI 发展
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {POPULAR_CATEGORIES.map((cat) => {
              const grad = categoryGradients[cat.slug] || "from-primary/20 to-transparent";
              return (
                <Link
                  key={cat.slug}
                  href={`/search?type=event&tag=${cat.slug}`}
                  className="group relative overflow-hidden p-5 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-md transition-all"
                >
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  {/* Content */}
                  <div className="relative z-10">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary mb-3 group-hover:scale-110 transition-transform">
                      {getCategoryIcon(cat.slug)}
                    </span>
                    <h3 className="font-semibold">{cat.label}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      浏览相关事件
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Latest News ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Newspaper className="h-6 w-6 text-primary" />
              最新 AI 资讯
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              来自论文、社区、社交平台、GitHub 的最新 AI 动态
            </p>
          </div>
          <Link
            href="/daily"
            className="group text-sm text-primary hover:underline inline-flex items-center gap-1"
          >
            查看全部 <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {latestNews.map((news) => {
            const platformColors: Record<string, string> = {
              official_blog: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
              x: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
              github: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
              arxiv: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
              reddit: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
              hacker_news: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
              bilibili: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
              news: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
              forum: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
            };
            const platformLabel = news.sourcePlatform || news.category;
            const platformColor = platformColors[news.sourcePlatform] || "bg-muted text-muted-foreground";

            return (
              <a
                key={news.id}
                href={news.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-sm transition-all"
              >
                {/* Left accent */}
                <div className="hidden sm:flex shrink-0 w-10 h-10 rounded-lg bg-primary/10 items-center justify-center group-hover:scale-110 transition-transform">
                  <Newspaper className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${platformColor}`}>
                      {platformLabel}
                    </span>
                    {news.publishedAt && (
                      <span className="text-[10px] text-muted-foreground">
                        {formatDateShort(news.publishedAt)}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-medium line-clamp-1 group-hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                  {news.summary && (
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                      {news.summary}
                    </p>
                  )}
                </div>
                <ImportanceBadge score={news.importanceScore} size="sm" />
              </a>
            );
          })}
        </div>
      </section>

      {/* ─── Explore More ─────────────────────────────────── */}
      <section className="bg-gradient-to-b from-muted/30 to-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold">开始探索 AI 世界</h2>
            <p className="text-muted-foreground mt-2">
              从这些入口开始你的 AI 知识之旅
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {entityTypeCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.type}
                  href={card.href}
                  className="group flex flex-col items-center gap-3 p-6 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} text-white shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold">{card.label}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {entityCounts[i]} {card.countLabel}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
