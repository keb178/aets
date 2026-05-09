"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { NEWS_CATEGORIES } from "@/lib/constants";

export default function NewNewsPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    summary: "",
    url: "",
    sourcePlatform: "",
    sourceType: "",
    category: "news",
    publishedAt: "",
    importanceScore: 5,
    status: "published",
    isReviewed: true,
  });
  const [saving, setSaving] = useState(false);

  function updateField(field: string, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const res = await fetch("/api/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        publishedAt: form.publishedAt ? new Date(form.publishedAt) : null,
      }),
    });

    if (res.ok) {
      router.push("/admin/news");
    } else {
      alert("保存失败");
    }
    setSaving(false);
  }

  return (
    <div className="max-w-2xl">
      <Link href="/admin/news" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" /> 返回资讯列表
      </Link>
      <h1 className="text-2xl font-bold mb-6">新增资讯</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">标题 *</label>
          <input type="text" value={form.title} onChange={(e) => updateField("title", e.target.value)} required className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">摘要</label>
          <textarea value={form.summary} onChange={(e) => updateField("summary", e.target.value)} rows={3} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">原文链接</label>
          <input type="url" value={form.url} onChange={(e) => updateField("url", e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">分类</label>
            <select value={form.category} onChange={(e) => updateField("category", e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg bg-background">
              {NEWS_CATEGORIES.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">重要程度</label>
            <input type="number" min="1" max="10" value={form.importanceScore} onChange={(e) => updateField("importanceScore", parseInt(e.target.value))} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">发布时间</label>
          <input type="date" value={form.publishedAt} onChange={(e) => updateField("publishedAt", e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium disabled:opacity-50">
            <Save className="h-4 w-4" /> {saving ? "保存中..." : "创建资讯"}
          </button>
          <Link href="/admin/news" className="px-6 py-2 border border-border rounded-lg hover:bg-accent">取消</Link>
        </div>
      </form>
    </div>
  );
}
