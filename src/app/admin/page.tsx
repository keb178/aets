import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  CalendarDays,
  Newspaper,
  Link2,
  Tags,
  Users,
  TrendingUp,
  Clock,
} from "lucide-react";

export default async function AdminDashboard() {
  const statsRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/stats`, {
    cache: "no-store",
  });
  const stats = await statsRes.json();
  const data = stats.data;

  const cards = [
    { label: "事件总数", value: data.eventCount, icon: CalendarDays, href: "/admin/events", color: "text-blue-600" },
    { label: "已发布事件", value: data.publishedEventCount, icon: TrendingUp, href: "/admin/events", color: "text-green-600" },
    { label: "资讯总数", value: data.newsCount, icon: Newspaper, href: "/admin/news", color: "text-purple-600" },
    { label: "待审核资讯", value: data.pendingNewsCount, icon: Clock, href: "/admin/news", color: "text-amber-600" },
    { label: "来源链接", value: data.sourceCount, icon: Link2, href: "/admin/sources", color: "text-cyan-600" },
    { label: "实体总数", value: data.entityCount, icon: Users, href: "/admin/entities", color: "text-rose-600" },
    { label: "标签总数", value: data.tagCount, icon: Tags, href: "/admin/tags", color: "text-indigo-600" },
  ];

  // Also fetch using prisma directly as fallback
  let fallbackCards = cards;
  if (!data || data.eventCount === undefined) {
    const [eventCount, newsCount, sourceCount, entityCount, tagCount] = await Promise.all([
      prisma.event.count(),
      prisma.dailyNews.count(),
      prisma.source.count(),
      prisma.entity.count(),
      prisma.tag.count(),
    ]);
    fallbackCards = cards.map((c) => {
      if (c.label === "事件总数") return { ...c, value: eventCount };
      if (c.label === "资讯总数") return { ...c, value: newsCount };
      if (c.label === "来源链接") return { ...c, value: sourceCount };
      if (c.label === "实体总数") return { ...c, value: entityCount };
      if (c.label === "标签总数") return { ...c, value: tagCount };
      return c;
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">后台概览</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {(fallbackCards || cards).map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="p-5 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <card.icon className={`h-6 w-6 ${card.color}`} />
            </div>
            <div className="text-2xl font-bold">{card.value ?? "—"}</div>
            <div className="text-sm text-muted-foreground mt-1">{card.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <h2 className="text-xl font-bold mt-10 mb-4">快捷操作</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/admin/events/new"
          className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 text-center"
        >
          <CalendarDays className="h-6 w-6 text-primary mx-auto mb-2" />
          <span className="font-medium">新增事件</span>
        </Link>
        <Link
          href="/admin/news/new"
          className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 text-center"
        >
          <Newspaper className="h-6 w-6 text-primary mx-auto mb-2" />
          <span className="font-medium">新增资讯</span>
        </Link>
        <Link
          href="/admin/entities/new"
          className="p-4 bg-card border border-border rounded-xl hover:border-primary/30 text-center"
        >
          <Users className="h-6 w-6 text-primary mx-auto mb-2" />
          <span className="font-medium">新增实体</span>
        </Link>
      </div>
    </div>
  );
}
