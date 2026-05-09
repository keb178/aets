"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Trash2, Search, ExternalLink } from "lucide-react";

export default function AdminSourcesPage() {
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", url: "", platform: "", sourceType: "", isOfficial: false });

  useEffect(() => { fetchSources(); }, []);

  async function fetchSources() {
    setLoading(true);
    const res = await fetch("/api/sources");
    const json = await res.json();
    setSources(json.data);
    setLoading(false);
  }

  async function addSource(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/sources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ title: "", url: "", platform: "", sourceType: "", isOfficial: false });
    setShowForm(false);
    fetchSources();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">来源管理</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
        >
          <Plus className="h-4 w-4" /> 新增来源
        </button>
      </div>

      {showForm && (
        <form onSubmit={addSource} className="p-4 border border-border rounded-lg mb-6 space-y-3">
          <input type="text" placeholder="标题" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
          <input type="url" placeholder="URL" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} required className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
          <div className="grid grid-cols-2 gap-3">
            <input type="text" placeholder="平台 (如 arXiv, GitHub)" value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className="px-3 py-2 border border-border rounded-lg bg-background" />
            <input type="text" placeholder="类型 (如 paper, news)" value={form.sourceType} onChange={(e) => setForm({ ...form, sourceType: e.target.value })} className="px-3 py-2 border border-border rounded-lg bg-background" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isOfficial} onChange={(e) => setForm({ ...form, isOfficial: e.target.checked })} />
            官方来源
          </label>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm">保存</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border border-border rounded-lg text-sm">取消</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">加载中...</div>
      ) : sources.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">暂无来源</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-medium">标题</th>
                <th className="text-left py-3 px-2 font-medium hidden md:table-cell">URL</th>
                <th className="text-left py-3 px-2 font-medium hidden md:table-cell">平台</th>
                <th className="text-left py-3 px-2 font-medium">官方</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((src) => (
                <tr key={src.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-2 font-medium">{src.title}</td>
                  <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary inline-flex items-center gap-1">
                      {src.url?.slice(0, 50)}... <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                  <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">{src.platform}</td>
                  <td className="py-3 px-2">{src.isOfficial ? <span className="text-xs text-green-600">是</span> : <span className="text-xs text-muted-foreground">否</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
