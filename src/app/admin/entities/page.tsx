"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ENTITY_TYPES } from "@/lib/constants";
import { Plus, Edit } from "lucide-react";

export default function AdminEntitiesPage() {
  const [entities, setEntities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("");

  useEffect(() => { fetchEntities(); }, [typeFilter]);

  async function fetchEntities() {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("limit", "100");
    if (typeFilter) params.set("type", typeFilter);
    const res = await fetch(`/api/entities?${params}`);
    const json = await res.json();
    setEntities(json.data);
    setLoading(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">实体管理</h1>
        <Link
          href="/admin/entities/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
        >
          <Plus className="h-4 w-4" /> 新增实体
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setTypeFilter("")}
          className={`px-3 py-1.5 rounded-full text-sm font-medium ${!typeFilter ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
        >
          全部
        </button>
        {ENTITY_TYPES.map((t) => (
          <button
            key={t.value}
            onClick={() => setTypeFilter(t.value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium ${typeFilter === t.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">加载中...</div>
      ) : entities.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">暂无实体</div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {entities.map((entity) => (
            <div key={entity.id} className="p-4 bg-card border border-border rounded-xl">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-medium">{entity.name}</h3>
                  <span className="text-xs text-muted-foreground">
                    {ENTITY_TYPES.find((t) => t.value === entity.entityType)?.label || entity.entityType}
                  </span>
                  {entity.summary && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{entity.summary}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
