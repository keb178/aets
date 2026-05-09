"use client";

import Link from "next/link";
import { formatDateShort } from "@/lib/utils";
import { EVENT_TYPES } from "@/lib/constants";

interface EventItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  eventDate: Date;
  eventType: string;
  importanceScore: number;
  tags: { tag: { id: string; name: string; slug: string } }[];
  entities: { entity: { id: string; name: string; entityType: string; slug: string } }[];
}

interface HomeEventsTimelineProps {
  events: EventItem[];
}

const typeColors: Record<string, string> = {
  theory: "bg-purple-500",
  paper: "bg-blue-500",
  model_release: "bg-green-500",
  product_launch: "bg-cyan-500",
  breakthrough: "bg-amber-500",
  open_source: "bg-emerald-500",
  tool_launch: "bg-teal-500",
  funding: "bg-rose-500",
  policy: "bg-red-500",
};

const typeLabels: Record<string, string> = {
  theory: "理论",
  paper: "论文",
  model_release: "模型",
  product_launch: "产品",
  breakthrough: "突破",
  open_source: "开源",
  tool_launch: "工具",
  funding: "融资",
  policy: "政策",
};

export default function HomeEventsTimeline({ events }: HomeEventsTimelineProps) {
  // Alternate layout - left/right
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />

      <div className="space-y-6">
        {events.map((event, i) => {
          const isLeft = i % 2 === 0;
          const typeColor = typeColors[event.eventType] || "bg-primary";
          const typeLabel = typeLabels[event.eventType] || event.eventType;

          return (
            <div key={event.id} className="relative pl-12 md:pl-0">
              {/* Timeline dot (always on left on mobile, alternating on desktop) */}
              <div className="absolute left-2.5 md:left-1/2 top-2 -translate-x-1/2 z-10">
                <div className={`w-3 h-3 rounded-full ${typeColor} ring-4 ring-background shadow-sm`} />
              </div>

              {/* Content card */}
              <div className={`md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8 md:mr-auto" : "md:pl-8 md:ml-auto"}`}>
                <div className="group relative p-4 sm:p-5 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-md transition-all">
                  {/* Hover accent */}
                  <div className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full ${typeColor} opacity-0 group-hover:opacity-100 transition-opacity`} />

                  {/* Header */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium text-white ${typeColor}`}>
                        {typeLabel}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {event.eventDate.getFullYear()}
                      </span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 font-medium">
                      ★{event.importanceScore}
                    </span>
                  </div>

                  {/* Title */}
                  <Link href={`/events/${event.slug}`}>
                    <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                      {event.title}
                    </h3>
                  </Link>

                  {/* Summary */}
                  <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {event.summary}
                  </p>

                  {/* Tags */}
                  {event.tags.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {event.tags.slice(0, 4).map((et) => (
                        <span
                          key={et.tag.id}
                          className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground"
                        >
                          {et.tag.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Entities */}
                  {event.entities.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {event.entities.slice(0, 3).map((ee) => (
                        <span
                          key={ee.entity.id}
                          className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/5 text-primary/80"
                        >
                          {ee.entity.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* "View all" link at bottom */}
      <div className="relative pl-12 md:pl-0 mt-6 text-center">
        <div className="absolute left-2.5 md:left-1/2 top-0 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-primary/30 bg-background" />
        <Link
          href="/timeline"
          className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium mt-4"
        >
          查看更多事件 →
        </Link>
      </div>
    </div>
  );
}
