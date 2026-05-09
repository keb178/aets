"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, ArrowRight, Clock, Newspaper, Sparkles } from "lucide-react";

interface HomeHeroProps {
  eventCount: number;
  entityCount: number;
  newsCount: number;
  entityCounts: { label: string; count: number; countLabel: string }[];
}

export default function HomeHero({ eventCount, entityCount, newsCount, entityCounts }: HomeHeroProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Animated gradient styles
  const gradientStyle = mounted
    ? {
        backgroundImage: `
          radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59,130,246,0.15), transparent),
          radial-gradient(ellipse 50% 40% at 0% 80%, rgba(139,92,246,0.08), transparent),
          radial-gradient(ellipse 50% 40% at 100% 80%, rgba(16,185,129,0.08), transparent)
        `,
      }
    : {};

  return (
    <section className="relative overflow-hidden border-b border-border" style={gradientStyle}>
      {/* Animated particles */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `rgba(59,130,246,${Math.random() * 0.3 + 0.1})`,
                animation: `float ${Math.random() * 8 + 6}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6 border border-primary/20">
            <Sparkles className="h-3 w-3" />
            AI 知识百科全书 · 持续更新中
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-primary via-blue-500 to-violet-500 bg-clip-text text-transparent">
              AI
            </span>{" "}
            <span className="text-foreground">发展史地图</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            系统化展示人工智能发展历史、重要人物、论文、模型、工具、公司和每日 AI 动态的知识平台
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-lg mx-auto">
            <Link
              href="/search"
              className="flex items-center gap-3 bg-background border border-border rounded-xl px-4 py-3 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <Search className="h-5 w-5 text-muted-foreground shrink-0" />
              <span className="text-muted-foreground flex-1 text-left text-sm">
                搜索 AI 事件、人物、公司、论文、模型...
              </span>
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs bg-muted rounded text-muted-foreground">
                ⌘K
              </kbd>
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/timeline"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              <Clock className="h-4 w-4" />
              浏览 AI 时间轴
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/daily"
              className="inline-flex items-center gap-2 bg-card border border-border px-6 py-3 rounded-xl font-medium hover:bg-accent transition-all"
            >
              <Newspaper className="h-4 w-4" />
              查看今日资讯
            </Link>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="grid grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-card p-5 text-center">
              <div className="text-3xl font-bold text-primary">{eventCount}</div>
              <div className="text-xs text-muted-foreground mt-1">历史事件</div>
            </div>
            <div className="bg-card p-5 text-center">
              <div className="text-3xl font-bold text-primary">{entityCount}</div>
              <div className="text-xs text-muted-foreground mt-1">实体条目</div>
            </div>
            <div className="bg-card p-5 text-center">
              <div className="text-3xl font-bold text-primary">{newsCount}</div>
              <div className="text-xs text-muted-foreground mt-1">AI 资讯</div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes (inject once) */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
          50% { transform: translateY(-10px) translateX(-5px); opacity: 0.4; }
          75% { transform: translateY(-30px) translateX(15px); opacity: 0.7; }
        }
      `}</style>
    </section>
  );
}
