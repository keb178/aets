"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { formatDateShort, truncate } from "@/lib/utils";
import TagBadge from "@/components/shared/tag-badge";
import ImportanceBadge from "@/components/shared/importance-badge";
import EntityLink from "@/components/shared/entity-link";
import { Search as SearchIcon, FileText, Newspaper, User, Building2, Cpu, Wrench, BookOpen, SlidersHorizontal, X } from "lucide-react";
import type { EntityType } from "@/lib/constants";

interface SearchResult {
  _type: string;
  id: string;
  title?: string;
  name?: string;
  slug?: string;
  summary?: string;
  eventDate?: string;
  importanceScore?: number;
  tags?: { tag: { id: string; name: string; slug: string } }[];
  entityType?: string;
}

export default function SearchPageWrapper() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-muted-foreground">加载中...</div>}>
      <SearchPage />
    </Suspense>
  );
}

function SearchPage() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [type, setType] = useState(searchParams.get("type") || "all");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const performSearch = useCallback(async () => {
    if (!query.trim()) return;
    setLoading(true);
    const params = new URLSearchParams();
    params.set("q", query);
    params.set("type", type);
    params.set("limit", "30");

    const res = await fetch(`/api/search?${params}`);
    const json = await res.json();
    setResults(json.data);
    setLoading(false);
  }, [query, type]);

  useEffect(() => {
    if (query) performSearch();
  }, [query, type, performSearch]);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setQuery(q);
    }
  }, [searchParams]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    performSearch();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-6">搜索</h1>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索 AI 事件、人物、公司、论文、模型..."
            className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-background text-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
            autoFocus
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setResults([]);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {/* Type filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { value: "all", label: "全部", icon: SearchIcon },
          { value: "event", label: "事件", icon: FileText },
          { value: "news", label: "资讯", icon: Newspaper },
          { value: "entity", label: "实体", icon: User },
        ].map((filter) => (
          <button
            key={filter.value}
            onClick={() => setType(filter.value)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              type === filter.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            <filter.icon className="h-4 w-4" />
            {filter.label}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">搜索中...</div>
      ) : results.length === 0 && query ? (
        <div className="text-center py-12 text-muted-foreground">
          没有找到与 "{query}" 相关的结果
        </div>
      ) : results.length === 0 ? null : (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground mb-4">
            找到 {results.length} 个结果
          </p>
          {results.map((result) => {
            if (result._type === "event") {
              return (
                <Link
                  key={`event-${result.id}`}
                  href={`/events/${result.slug}`}
                  className="block p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4 text-primary" />
                        <span className="text-xs text-muted-foreground">事件</span>
                        {result.eventDate && (
                          <span className="text-xs text-muted-foreground">
                            {formatDateShort(result.eventDate)}
                          </span>
                        )}
                      </div>
                      <h3 className="font-medium">{result.title}</h3>
                      {result.summary && (
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                          {result.summary}
                        </p>
                      )}
                      {result.tags && result.tags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {result.tags.slice(0, 3).map((t) => (
                            <TagBadge key={t.tag.id} name={t.tag.name} />
                          ))}
                        </div>
                      )}
                    </div>
                    {result.importanceScore && (
                      <ImportanceBadge score={result.importanceScore} />
                    )}
                  </div>
                </Link>
              );
            }

            if (result._type === "news") {
              return (
                <div
                  key={`news-${result.id}`}
                  className="p-4 bg-card border border-border rounded-xl"
                >
                  <div className="flex items-start gap-3">
                    <Newspaper className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground">资讯</span>
                      </div>
                      <h3 className="font-medium">{result.title}</h3>
                      {result.summary && (
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                          {result.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            if (result._type === "entity") {
              return (
                <Link
                  key={`entity-${result.id}`}
                  href={`/entities/${result.entityType}/${result.slug}`}
                  className="block p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-primary shrink-0" />
                    <div>
                      <h3 className="font-medium">{result.name}</h3>
                      {result.summary && (
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {result.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            }

            return null;
          })}
        </div>
      )}
    </div>
  );
}
