"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatDateShort } from "@/lib/utils";
import StatusBadge from "@/components/shared/status-badge";
import { Plus, Edit, Trash2, Search, ArrowRightFromLine } from "lucide-react";

export default function AdminNewsPage() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchNews(); }, []);

  async function fetchNews() {
    setLoading(true);
    const res = await fetch("/api/news?limit=100&sortBy=createdAt&sortOrder=desc");
    const json = await res.json();
    setNews(json.data);
    setLoading(false);
  }

  async function deleteNews(id: string) {
    if (!confirm("确定删除这条资讯？")) return;
    await fetch(`/api/news/${id}`, { method: "DELETE" });
    fetchNews();
  }

  async function convertToEvent(id: string) {
    if (!confirm("将这条资讯转为时间轴事件？")) return;
    const item = news.find((n) => n.id === id);
    if (!item) return;

    // Create event from news
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: item.title,
        slug: item.title.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-"),
        summary: item.summary,
        eventDate: item.publishedAt || new Date(),
        eventType: "news",
        importanceScore: item.importanceScore,
        status: "draft",
      }),
    });

    if (res.ok) {
      // Mark news as converted
      await fetch(`/api/news/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAddedToTimeline: true, isReviewed: true, status: "published" }),
      });
      fetchNews();
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">资讯管理</h1>
        <Link
          href="/admin/news/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
        >
          <Plus className="h-4 w-4" /> 新增资讯
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">加载中...</div>
      ) : news.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">暂无资讯</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-medium">标题</th>
                <th className="text-left py-3 px-2 font-medium hidden md:table-cell">分类</th>
                <th className="text-left py-3 px-2 font-medium hidden md:table-cell">日期</th>
                <th className="text-left py-3 px-2 font-medium">状态</th>
                <th className="text-left py-3 px-2 font-medium">时间轴</th>
                <th className="text-right py-3 px-2 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {news.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-2">
                    <div className="font-medium line-clamp-1">{item.title}</div>
                  </td>
                  <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">
                    {item.category}
                  </td>
                  <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">
                    {item.publishedAt ? formatDateShort(item.publishedAt) : "-"}
                  </td>
                  <td className="py-3 px-2">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="py-3 px-2">
                    {item.isAddedToTimeline ? (
                      <span className="text-xs text-green-600">已加入</span>
                    ) : (
                      <button
                        onClick={() => convertToEvent(item.id)}
                        className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                      >
                        <ArrowRightFromLine className="h-3 w-3" /> 转为事件
                      </button>
                    )}
                  </td>
                  <td className="py-3 px-2 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => deleteNews(item.id)}
                        className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
