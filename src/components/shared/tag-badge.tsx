import Link from "next/link";
import { cn } from "@/lib/utils";

interface TagBadgeProps {
  name: string;
  slug?: string;
  className?: string;
  size?: "sm" | "default";
}

export default function TagBadge({
  name,
  slug,
  className,
  size = "sm",
}: TagBadgeProps) {
  const classes = cn(
    "inline-flex items-center rounded-full font-medium transition-colors hover:bg-primary/20",
    size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
    "bg-primary/10 text-primary",
    className
  );

  if (slug) {
    return (
      <Link href={`/search?tag=${slug}`} className={classes}>
        {name}
      </Link>
    );
  }

  return <span className={classes}>{name}</span>;
}
