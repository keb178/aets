import { cn } from "@/lib/utils";

interface ImportanceBadgeProps {
  score: number;
  className?: string;
  size?: "default" | "sm";
}

export default function ImportanceBadge({
  score,
  className,
  size = "default",
}: ImportanceBadgeProps) {
  const getColor = () => {
    if (score >= 8) return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
    if (score >= 5) return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
    return "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400";
  };

  const getLabel = () => {
    if (score >= 8) return "重要";
    if (score >= 5) return "普通";
    return "一般";
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        size === "sm" ? "px-1.5 py-0 text-[10px]" : "px-2 py-0.5 text-xs",
        getColor(),
        className
      )}
      title={`重要程度: ${score}/10`}
    >
      ⭐{score}
    </span>
  );
}
