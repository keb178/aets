"use client";

import Link from "next/link";
import { X, ExternalLink, CalendarDays, FileText } from "lucide-react";
import { formatDateShort } from "@/lib/utils";
import { EVENT_TYPES } from "@/lib/constants";
import TagBadge from "@/components/shared/tag-badge";
import ImportanceBadge from "@/components/shared/importance-badge";
import type { GraphNodeDatum } from "./timeline-graph";

interface DetailPanelProps {
  node: GraphNodeDatum | null;
  onClose: () => void;
}

export default function DetailPanel({ node, onClose }: DetailPanelProps) {
  if (!node) return null;

  const data = node.data;

  if (node.type === "year") {
    return (
      <div className="w-80 border-l border-border bg-card h-full overflow-y-auto">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="font-bold text-lg">{node.label}</h2>
          <button onClick={onClose} className="p-1 hover:bg-accent rounded">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4">
          <p className="text-sm text-muted-foreground">
            {node.label} 年是人工智能发展的重要一年。点击左侧展开的事件节点查看详情。
          </p>
        </div>
      </div>
    );
  }

  if (node.type === "event" && data) {
    return (
      <div className="w-80 border-l border-border bg-card h-full overflow-y-auto">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="font-bold text-lg leading-tight">{data.title}</h2>
          <button onClick={onClose} className="p-1 hover:bg-accent rounded shrink-0">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {EVENT_TYPES.find((t) => t.value === data.eventType)?.label || data.eventType}
            </span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays className="h-3 w-3" />
              {formatDateShort(data.eventDate)}
            </div>
            <ImportanceBadge score={data.importanceScore} />
          </div>

          {/* Summary */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {data.summary}
          </p>

          {/* Tags */}
          {data.tags && data.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {data.tags.map((et: any) => (
                <TagBadge key={et.tag.id} name={et.tag.name} size="sm" />
              ))}
            </div>
          )}

          {/* Entities */}
          {data.entities && data.entities.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Related entities
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {data.entities.map((ee: any) => {
                  const colors: Record<string, string> = {
                    person: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
                    company: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
                    model: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
                    paper: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
                    tool: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
                  };
                  return (
                    <span
                      key={ee.entity.id}
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        colors[ee.entity.entityType] || "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                      }`}
                    >
                      {ee.entity.name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sources */}
          {data.sources && data.sources.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                Sources
              </h3>
              <div className="space-y-1">
                {data.sources.slice(0, 3).map((es: any) => (
                  <a
                    key={es.source.id}
                    href={es.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    <ExternalLink className="h-3 w-3 shrink-0" />
                    <span className="truncate">{es.source.title || es.source.url}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* View full detail */}
          <Link
            href={`/events/${data.slug || data.id}`}
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
          >
            <FileText className="h-4 w-4" />
            View full detail →
          </Link>
        </div>
      </div>
    );
  }

  if (node.type === "entity" && data) {
    return (
      <div className="w-80 border-l border-border bg-card h-full overflow-y-auto">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="font-bold text-lg">{data.name}</h2>
          <button onClick={onClose} className="p-1 hover:bg-accent rounded shrink-0">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
            {data.entityType}
          </span>
          {data.summary && (
            <p className="text-sm text-muted-foreground leading-relaxed">{data.summary}</p>
          )}
          <Link
            href={`/entities/${data.entityType}/${data.slug}`}
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            View detail page →
          </Link>
        </div>
      </div>
    );
  }

  return null;
}
