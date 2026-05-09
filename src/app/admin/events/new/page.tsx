"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { EVENT_TYPES, EVENT_STATUSES } from "@/lib/constants";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function EventFormPage() {
  const router = useRouter();
  const params = useParams();
  const isEdit = !!params?.id;

  const [form, setForm] = useState({
    title: "",
    slug: "",
    summary: "",
    content: "",
    background: "",
    impact: "",
    eventDate: "",
    eventType: "paper",
    importanceScore: 5,
    status: "draft",
    isFeatured: false,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`/api/events/${params.id}`)
        .then((r) => r.json())
        .then(({ data }) => {
          setForm({
            title: data.title,
            slug: data.slug,
            summary: data.summary,
            content: data.content,
            background: data.background,
            impact: data.impact,
            eventDate: data.eventDate?.slice(0, 10) || "",
            eventType: data.eventType,
            importanceScore: data.importanceScore,
            status: data.status,
            isFeatured: data.isFeatured,
          });
        });
    }
  }, [isEdit, params?.id]);

  function updateField(field: string, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Auto-generate slug from title
    if (field === "title" && !isEdit) {
      setForm((prev) => ({
        ...prev,
        title: value,
        slug: value
          .toLowerCase()
          .replace(/[^\w\u4e00-\u9fa5\s-]/g, "")
          .replace(/[\s_]+/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-+|-+$/g, ""),
      }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const url = isEdit ? `/api/events/${params.id}` : "/api/events";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        eventDate: new Date(form.eventDate),
      }),
    });

    if (res.ok) {
      router.push("/admin/events");
    } else {
      alert("保存失败，请检查表单");
    }
    setSaving(false);
  }

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/events"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> 返回事件列表
      </Link>

      <h1 className="text-2xl font-bold mb-6">
        {isEdit ? "编辑事件" : "新增事件"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">标题 *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              required
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Slug</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => updateField("slug", e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">日期 *</label>
            <input
              type="date"
              value={form.eventDate}
              onChange={(e) => updateField("eventDate", e.target.value)}
              required
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">事件类型</label>
            <select
              value={form.eventType}
              onChange={(e) => updateField("eventType", e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            >
              {EVENT_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">状态</label>
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            >
              {EVENT_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">重要程度 (1-10)</label>
            <input
              type="number"
              min="1"
              max="10"
              value={form.importanceScore}
              onChange={(e) => updateField("importanceScore", parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">摘要</label>
          <textarea
            value={form.summary}
            onChange={(e) => updateField("summary", e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">详细介绍</label>
          <textarea
            value={form.content}
            onChange={(e) => updateField("content", e.target.value)}
            rows={6}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">背景</label>
          <textarea
            value={form.background}
            onChange={(e) => updateField("background", e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">影响</label>
          <textarea
            value={form.impact}
            onChange={(e) => updateField("impact", e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isFeatured"
            checked={form.isFeatured}
            onChange={(e) => updateField("isFeatured", e.target.checked)}
            className="rounded border-border"
          />
          <label htmlFor="isFeatured" className="text-sm">设为精选事件</label>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-border">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "保存中..." : (isEdit ? "更新事件" : "创建事件")}
          </button>
          <Link
            href="/admin/events"
            className="px-6 py-2 border border-border rounded-lg hover:bg-accent"
          >
            取消
          </Link>
        </div>
      </form>
    </div>
  );
}
