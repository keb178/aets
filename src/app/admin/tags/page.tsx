"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function AdminTagsPage() {
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", slug: "", description: "" });

  useEffect(() => { fetchTags(); }, []);

  async function fetchTags() {
    setLoading(true);
    const res = await fetch("/api/tags");
    const json = await res.json();
    setTags(json.data);
    setLoading(false);
  }

  async function addTag(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...form,
      slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-"),
    };
    await fetch("/api/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setForm({ name: "", slug: "", description: "" });
    setShowForm(false);
    fetchTags();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">标签管理</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
        >
          <Plus className="h-4 w-4" /> 新增标签
        </button>
      </div>

      {showForm && (
        <form onSubmit={addTag} className="p-4 border border-border rounded-lg mb-6 space-y-3">
          <input type="text" placeholder="标签名称" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
          <input type="text" placeholder="Slug (留空自动生成)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
          <input type="text" placeholder="描述" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm">保存</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border border-border rounded-lg text-sm">取消</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">加载中...</div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag.id} className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm">
              {tag.name}
              <span className="text-xs text-muted-foreground">({tag.slug})</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
