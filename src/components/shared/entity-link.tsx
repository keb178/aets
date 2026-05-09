import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  User,
  Building2,
  Library,
  Cpu,
  Wrench,
  GitPullRequest,
  Database,
  Lightbulb,
} from "lucide-react";
import type { EntityType } from "@/lib/constants";

interface EntityLinkProps {
  name: string;
  type: EntityType;
  slug?: string;
  className?: string;
  size?: "sm" | "default";
}

export default function EntityLink({
  name,
  type,
  slug,
  className,
  size = "sm",
}: EntityLinkProps) {
  const entityIcons: Record<string, React.ElementType> = {
    person: User, company: Building2, organization: Building2,
    paper: Library, model: Cpu, tool: Wrench,
    github_project: GitPullRequest, dataset: Database, concept: Lightbulb,
  };

  const entityColors: Record<string, string> = {
    person: "text-blue-600 dark:text-blue-400",
    company: "text-emerald-600 dark:text-emerald-400",
    organization: "text-emerald-600 dark:text-emerald-400",
    paper: "text-purple-600 dark:text-purple-400",
    model: "text-orange-600 dark:text-orange-400",
    tool: "text-cyan-600 dark:text-cyan-400",
    github_project: "text-gray-600 dark:text-gray-400",
    dataset: "text-rose-600 dark:text-rose-400",
    concept: "text-indigo-600 dark:text-indigo-400",
  };

  const Icon = entityIcons[type] || Lightbulb;
  const href = slug ? `/entities/${type}/${slug}` : "#";

  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-1 transition-colors",
        entityColors[type] || "text-primary",
        slug ? "hover:underline cursor-pointer" : "",
        size === "sm" ? "text-xs" : "text-sm",
        className
      )}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
      {name}
    </span>
  );

  if (slug) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
