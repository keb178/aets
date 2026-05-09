import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ENTITY_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import TagBadge from "@/components/shared/tag-badge";
import { ArrowLeft, Globe, ExternalLink, User, Building2, Library, Cpu, Wrench, GitPullRequest, Database, Lightbulb, ChevronRight } from "lucide-react";
import type { EntityType } from "@/lib/constants";

export default async function EntityDetailPage({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { type, slug } = await params;

  const entityIcons: Record<string, React.ElementType> = {
    person: User, company: Building2, organization: Building2,
    paper: Library, model: Cpu, tool: Wrench,
    github_project: GitPullRequest, dataset: Database, concept: Lightbulb,
  };

  const entity = await prisma.entity.findUnique({
    where: { slug },
    include: {
      events: {
        include: {
          event: {
            include: { tags: { include: { tag: true } } },
          },
        },
        orderBy: { event: { eventDate: "desc" } },
      },
    },
  });

  if (!entity || entity.entityType !== type) {
    notFound();
  }

  const Icon = entityIcons[entity.entityType] || Lightbulb;
  const typeLabel = ENTITY_TYPES.find((t) => t.value === entity.entityType)?.label || entity.entityType;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href={`/entities/${type}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> 返回{typeLabel}列表
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <Icon className="h-6 w-6 text-primary" />
          <span className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
            {typeLabel}
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">{entity.name}</h1>
        {entity.summary && (
          <p className="mt-3 text-lg text-muted-foreground">{entity.summary}</p>
        )}
      </div>

      {/* Description */}
      {entity.description && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">详细介绍</h2>
          <p className="text-muted-foreground leading-relaxed">{entity.description}</p>
        </section>
      )}

      {/* Official URL */}
      {entity.officialUrl && (
        <section className="mb-8">
          <a
            href={entity.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <Globe className="h-4 w-4" />
            官网
            <ExternalLink className="h-3 w-3" />
          </a>
        </section>
      )}

      {/* Related Events */}
      {entity.events.length > 0 && (
        <section className="pt-8 border-t border-border">
          <h2 className="text-xl font-semibold mb-4">
            相关事件 ({entity.events.length})
          </h2>
          <div className="space-y-3">
            {entity.events.map((ee) => (
              <Link
                key={ee.id}
                href={`/events/${ee.event.slug}`}
                className="block p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-primary">
                        {ee.event.eventDate.getFullYear()}
                      </span>
                      {ee.relationType && (
                        <span className="text-xs text-muted-foreground">
                          {ee.relationType}
                        </span>
                      )}
                    </div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">
                      {ee.event.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                      {ee.event.summary}
                    </p>
                    {ee.event.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {ee.event.tags.slice(0, 3).map((et) => (
                          <TagBadge key={et.tag.id} name={et.tag.name} />
                        ))}
                      </div>
                    )}
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
