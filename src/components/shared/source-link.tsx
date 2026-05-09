import { cn } from "@/lib/utils";
import { ExternalLink, Globe, FileText, Code, MessageSquare } from "lucide-react";

interface SourceLinkProps {
  title: string;
  url: string;
  platform?: string;
  isOfficial?: boolean;
  className?: string;
}

export default function SourceLink({
  title,
  url,
  platform,
  isOfficial,
  className,
}: SourceLinkProps) {
  const platformIcons: Record<string, React.ElementType> = {
    github: Code, x: MessageSquare, twitter: MessageSquare,
    paper: FileText, arxiv: FileText,
  };

  const Icon = platform ? platformIcons[platform.toLowerCase()] : Globe;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors group",
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate max-w-[200px]">{title}</span>
      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
      {isOfficial && (
        <span className="text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded">
          官方
        </span>
      )}
    </a>
  );
}
