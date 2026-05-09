import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ENTITY_TYPES } from "@/lib/constants";
import { User, Building2, Library, Cpu, Wrench, GitPullRequest, Database, Lightbulb } from "lucide-react";
import type { EntityType } from "@/lib/constants";

export default async function EntityListPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;

  const entityIcons: Record<string, React.ElementType> = {
    person: User, company: Building2, organization: Building2,
    paper: Library, model: Cpu, tool: Wrench,
    github_project: GitPullRequest, dataset: Database, concept: Lightbulb,
  };

  const typeInfo = ENTITY_TYPES.find((t) => t.value === type);
  if (!typeInfo) notFound();

  const entities = await prisma.entity.findMany({
    where: { entityType: type },
    orderBy: { name: "asc" },
  });

  const Icon = entityIcons[type] || Lightbulb;
  const pluralLabel =
    type === "person" ? "人物" :
    type === "company" ? "公司" :
    type === "organization" ? "机构" :
    type === "paper" ? "论文" :
    type === "model" ? "模型" :
    type === "tool" ? "工具" :
    type === "github_project" ? "GitHub 项目" :
    type === "dataset" ? "数据集" :
    type === "concept" ? "技术概念" : type;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <Icon className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">{pluralLabel}</h1>
          <span className="text-muted-foreground">({entities.length})</span>
        </div>
        <p className="mt-2 text-muted-foreground">
          浏览 AI 领域的重要{pluralLabel}
        </p>
      </div>

      {entities.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          暂无数据
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {entities.map((entity) => (
            <Link
              key={entity.id}
              href={`/entities/${type}/${entity.slug}`}
              className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-sm transition-all group"
            >
              <Icon className="h-6 w-6 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-medium group-hover:text-primary transition-colors">
                  {entity.name}
                </h3>
                {entity.summary && (
                  <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                    {entity.summary}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
