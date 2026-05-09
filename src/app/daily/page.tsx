"use client";

import { useState, useEffect } from "react";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { formatDateShort } from "@/lib/utils";
import ImportanceBadge from "@/components/shared/importance-badge";
import TagBadge from "@/components/shared/tag-badge";
import { Search, Newspaper, ExternalLink, Globe, FileText, Code, MessageSquare } from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  sourcePlatform: string;
  sourceType: string;
  category: string;
  publishedAt: string;
  importanceScore: number;
  isReviewed: boolean;
  tags: { tag: { id: string; name: string; slug: string } }[];
}

export default function DailyNewsPage() {
  const platformIcons: Record<string, React.ElementType> = {
    github: Code, x: MessageSquare, twitter: MessageSquare,
    news: Globe, blog: FileText, official_blog: FileText,
    paper: FileText, arxiv: FileText, reddit: MessageSquare,
    hacker_news: Globe, bilibili: Globe, forum: MessageSquare,
  };
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchNews();
  }, [category]);

  async function fetchNews() {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("limit", "50");
    params.set("status", "published");
    if (category) params.set("category", category);
    if (search) params.set("search", search);

    const res = await fetch(`/api/news?${params}`);
    const json = await res.json();
    setNews(json.data);
    setLoading(false);
  }

  function handleSearch(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchNews();
  }

  // Group by date
  const grouped = news.reduce<Record<string, NewsItem[]>>((acc, item) => {
    const dateKey = item.publishedAt
      ? formatDateShort(item.publishedAt)
      : "未知日期";
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(item);
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Newspaper className="h-8 w-8 text-primary" />
          每日 AI 资讯
        </h1>
        <p className="mt-2 text-muted-foreground">
          AI 领域的最新动态，涵盖新闻、论文、模型发布、工具更新等
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-3">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索资讯..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium"
          >
            搜索
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("")}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              !category
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            全部
          </button>
          {NEWS_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                category === cat.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* News List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">加载中...</div>
      ) : Object.keys(grouped).length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">暂无资讯</div>
      ) : (
        <div className="space-y-8">
          {Object.entries(grouped).map(([dateKey, items]) => (
            <div key={dateKey}>
              <h2 className="text-lg font-semibold mb-4 sticky top-20 bg-background/80 backdrop-blur-sm py-2 z-10">
                {dateKey}
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  {items.length} 条
                </span>
              </h2>
              <div className="space-y-3">
                {items.map((item) => {
                  const PlatformIcon = platformIcons[item.sourcePlatform?.toLowerCase()] || Globe;
                  return (
                    <div
                      key={item.id}
                      className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <PlatformIcon className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {item.sourcePlatform || item.category}
                            </span>
                          </div>
                          <h3 className="font-medium line-clamp-2">{item.title}</h3>
                          {item.summary && (
                            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                              {item.summary}
                            </p>
                          )}
                          {item.tags.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {item.tags.map((nt) => (
                                <TagBadge key={nt.tag.id} name={nt.tag.name} />
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <ImportanceBadge score={item.importanceScore} />
                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                              title="查看原文"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
