"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ENTITY_TYPES } from "@/lib/constants";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function NewEntityPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", slug: "", entityType: "person", summary: "", description: "", officialUrl: "",
  });
  const [saving, setSaving] = useState(false);

  function updateField(field: string, value: any) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === "name" && !form.slug) {
      setForm((prev) => ({
        ...prev,
        name: value,
        slug: value.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-"),
      }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/entities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) router.push("/admin/entities");
    else alert("保存失败");
    setSaving(false);
  }

  return (
    <div className="max-w-2xl">
      <Link href="/admin/entities" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" /> 返回实体列表
      </Link>
      <h1 className="text-2xl font-bold mb-6">新增实体</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">名称 *</label>
          <input type="text" value={form.name} onChange={(e) => updateField("name", e.target.value)} required className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Slug</label>
          <input type="text" value={form.slug} onChange={(e) => updateField("slug", e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">类型</label>
          <select value={form.entityType} onChange={(e) => updateField("entityType", e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg bg-background">
            {ENTITY_TYPES.map((t) => (<option key={t.value} value={t.value}>{t.label}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">简介</label>
          <input type="text" value={form.summary} onChange={(e) => updateField("summary", e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">详细介绍</label>
          <textarea value={form.description} onChange={(e) => updateField("description", e.target.value)} rows={4} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">官网</label>
          <input type="url" value={form.officialUrl} onChange={(e) => updateField("officialUrl", e.target.value)} className="w-full px-3 py-2 border border-border rounded-lg bg-background" />
        </div>
        <div className="flex gap-3 pt-4 border-t border-border">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium disabled:opacity-50">
            <Save className="h-4 w-4" /> {saving ? "保存中..." : "创建实体"}
          </button>
          <Link href="/admin/entities" className="px-6 py-2 border border-border rounded-lg hover:bg-accent">取消</Link>
        </div>
      </form>
    </div>
  );
}
