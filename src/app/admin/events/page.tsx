"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatDateShort } from "@/lib/utils";
import { EVENT_TYPES } from "@/lib/constants";
import StatusBadge from "@/components/shared/status-badge";
import ImportanceBadge from "@/components/shared/importance-badge";
import { Plus, Edit, Trash2, Search } from "lucide-react";

export default function AdminEventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => { fetchEvents(); }, []);

  async function fetchEvents() {
    setLoading(true);
    const res = await fetch(`/api/events?limit=100&sortBy=createdAt&sortOrder=desc`);
    const json = await res.json();
    setEvents(json.data);
    setLoading(false);
  }

  async function deleteEvent(id: string) {
    if (!confirm("确定删除这个事件？")) return;
    await fetch(`/api/events/${id}`, { method: "DELETE" });
    fetchEvents();
  }

  const filtered = events.filter((e) =>
    !search || e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">事件管理</h1>
        <Link
          href="/admin/events/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> 新增事件
        </Link>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索事件..."
          className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">加载中...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">暂无事件</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-medium">标题</th>
                <th className="text-left py-3 px-2 font-medium hidden md:table-cell">类型</th>
                <th className="text-left py-3 px-2 font-medium hidden md:table-cell">日期</th>
                <th className="text-left py-3 px-2 font-medium">状态</th>
                <th className="text-right py-3 px-2 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((event) => (
                <tr key={event.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-2">
                    <div className="font-medium line-clamp-1">{event.title}</div>
                  </td>
                  <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">
                    {EVENT_TYPES.find((t) => t.value === event.eventType)?.label || event.eventType}
                  </td>
                  <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">
                    {formatDateShort(event.eventDate)}
                  </td>
                  <td className="py-3 px-2">
                    <StatusBadge status={event.status} />
                  </td>
                  <td className="py-3 px-2 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <ImportanceBadge score={event.importanceScore} />
                      <Link
                        href={`/admin/events/${event.id}/edit`}
                        className="p-1.5 hover:bg-accent rounded"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => deleteEvent(event.id)}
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
