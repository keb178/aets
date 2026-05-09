import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { EVENT_TYPES, ENTITY_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import TagBadge from "@/components/shared/tag-badge";
import ImportanceBadge from "@/components/shared/importance-badge";
import StatusBadge from "@/components/shared/status-badge";
import EntityLink from "@/components/shared/entity-link";
import SourceLink from "@/components/shared/source-link";
import {
  CalendarDays,
  FileText,
  Users,
  Building2,
  Cpu,
  Wrench,
  Link2,
  BookOpen,
  ArrowLeft,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import type { EntityType } from "@/lib/constants";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const event = await prisma.event.findUnique({
    where: { slug },
    include: {
      tags: { include: { tag: true } },
      entities: { include: { entity: true } },
      sources: { include: { source: true } },
    },
  });

  if (!event || event.status !== "published") {
    notFound();
  }

  // Get related events by shared tags
  const tagIds = event.tags.map((t) => t.tagId);
  const relatedEvents = tagIds.length > 0
    ? await prisma.event.findMany({
        where: {
          id: { not: event.id },
          tags: { some: { tagId: { in: tagIds } } },
          status: "published",
        },
        take: 5,
        orderBy: { importanceScore: "desc" },
      })
    : [];

  // Group entities by type
  const groupedEntities: Record<string, typeof event.entities> = {};
  for (const ee of event.entities) {
    const t = ee.entity.entityType;
    if (!groupedEntities[t]) groupedEntities[t] = [];
    groupedEntities[t].push(ee);
  }

  const entityTypeLabel = (type: string) =>
    ENTITY_TYPES.find((t) => t.value === type)?.label || type;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link
        href="/timeline"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> 返回时间轴
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
            {EVENT_TYPES.find((t) => t.value === event.eventType)?.label || event.eventType}
          </span>
          <ImportanceBadge score={event.importanceScore} />
          <StatusBadge status={event.status} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">{event.title}</h1>
        <div className="mt-3 flex items-center gap-2 text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <span>{formatDate(event.eventDate)}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
        <p className="text-lg leading-relaxed text-muted-foreground">
          {event.summary}
        </p>
      </div>

      {/* Main Content */}
      <div className="space-y-8">
        {event.content && (
          <section>
            <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> 详细介绍
            </h2>
            <div className="prose dark:prose-invert max-w-none">
              <p>{event.content}</p>
            </div>
          </section>
        )}

        {event.background && (
          <section>
            <h2 className="text-xl font-semibold mb-3">背景</h2>
            <p className="text-muted-foreground">{event.background}</p>
          </section>
        )}

        {event.impact && (
          <section>
            <h2 className="text-xl font-semibold mb-3">影响</h2>
            <p className="text-muted-foreground">{event.impact}</p>
          </section>
        )}

        {/* Related Entities */}
        {Object.keys(groupedEntities).length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-4">相关实体</h2>
            <div className="space-y-4">
              {Object.entries(groupedEntities).map(([type, items]) => (
                <div key={type}>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2 capitalize">
                    {entityTypeLabel(type)}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((ee) => (
                      <EntityLink
                        key={ee.id}
                        name={ee.entity.name}
                        type={ee.entity.entityType as EntityType}
                        slug={ee.entity.slug}
                        size="default"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tags */}
        {event.tags.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-3">标签</h2>
            <div className="flex flex-wrap gap-2">
              {event.tags.map((et) => (
                <TagBadge
                  key={et.tag.id}
                  name={et.tag.name}
                  slug={et.tag.slug}
                  size="default"
                />
              ))}
            </div>
          </section>
        )}

        {/* Sources */}
        {event.sources.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Link2 className="h-5 w-5 text-primary" /> 来源链接 ({event.sources.length})
            </h2>
            <div className="space-y-3">
              {event.sources.map((es) => (
                <div
                  key={es.id}
                  className="p-3 border border-border rounded-lg"
                >
                  <SourceLink
                    title={es.source.title}
                    url={es.source.url}
                    platform={es.source.platform}
                    isOfficial={es.source.isOfficial}
                  />
                  {es.source.notes && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {es.source.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Related Events */}
      {relatedEvents.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border">
          <h2 className="text-xl font-semibold mb-4">相关事件</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {relatedEvents.map((re) => (
              <Link
                key={re.id}
                href={`/events/${re.slug}`}
                className="p-4 border border-border rounded-lg hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <span className="text-xs text-muted-foreground">
                      {re.eventDate.getFullYear()}
                    </span>
                    <h3 className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                      {re.title}
                    </h3>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
