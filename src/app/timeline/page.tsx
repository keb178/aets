"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import TimelineGraph from "@/components/timeline/timeline-graph";
import DetailPanel from "@/components/timeline/detail-panel";
import type { GraphNodeDatum } from "@/components/timeline/timeline-graph";
import { EVENT_TYPES } from "@/lib/constants";
import { Filter, X, Eye, EyeOff } from "lucide-react";

const KEY_YEARS = [
  1950, 1956, 1958, 1966, 1986, 1997, 2011, 2012, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025,
];

export default function TimelinePageWrapper() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-muted-foreground">Loading...</div>}>
      <TimelinePage />
    </Suspense>
  );
}

function TimelinePage() {
  const searchParams = useSearchParams();
  const [years, setYears] = useState<number[]>(KEY_YEARS);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [yearData, setYearData] = useState<Record<number, any[]>>({});
  const [loadingYear, setLoadingYear] = useState(false);
  const [selectedNode, setSelectedNode] = useState<GraphNodeDatum | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Load data for a year
  const loadYearData = useCallback(async (year: number) => {
    if (yearData[year]) return; // Already cached
    setLoadingYear(true);
    try {
      const params = new URLSearchParams();
      params.set("yearFrom", String(year));
      params.set("yearTo", String(year));
      params.set("status", "published");
      params.set("limit", "30");
      params.set("include", "tags,entities,sources");

      const res = await fetch(`/api/events?${params}`);
      const json = await res.json();
      setYearData((prev) => ({ ...prev, [year]: json.data || [] }));
    } catch (e) {
      console.error("Failed to load year data:", e);
    }
    setLoadingYear(false);
  }, [yearData]);

  // Handle year selection
  const handleSelectYear = useCallback(
    (year: number | null) => {
      setSelectedYear(year);
      setSelectedNode(null);
      if (year !== null) {
        loadYearData(year);
      }
    },
    [loadYearData]
  );

  // Handle node selection (for detail panel)
  const handleSelectNode = useCallback((node: GraphNodeDatum | null) => {
    setSelectedNode(node);
  }, []);

  // Filter nodes by type
  const filteredYearData = selectedYear
    ? {
        [selectedYear]:
          yearData[selectedYear]?.filter((evt: any) => {
            if (typeFilter.length === 0) return true;
            return typeFilter.includes(evt.eventType);
          }) || [],
      }
    : {};

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* ─── Left: Timeline Graph ─────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div>
            <h1 className="text-lg font-bold">AI 知识探索图谱</h1>
            <p className="text-xs text-muted-foreground">
              点击年份节点展开事件，探索人物、模型、公司、论文之间的关联
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg hover:bg-accent"
            >
              <Filter className="h-3.5 w-3.5" />
              Filters
            </button>
            {selectedYear && (
              <button
                onClick={() => {
                  setSelectedYear(null);
                  setSelectedNode(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg hover:bg-accent"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Year filter chips (collapsible) */}
        {showFilters && (
          <div className="px-4 py-2 border-b border-border bg-muted/30">
            <div className="flex flex-wrap gap-1.5">
              {EVENT_TYPES.map((t) => {
                const active = typeFilter.includes(t.value);
                return (
                  <button
                    key={t.value}
                    onClick={() =>
                      setTypeFilter((prev) =>
                        active ? prev.filter((v) => v !== t.value) : [...prev, t.value]
                      )
                    }
                    className={`text-xs px-2 py-1 rounded-full border transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-muted-foreground border-border hover:border-primary/50"
                    }`}
                  >
                    {active ? <Eye className="h-3 w-3 inline mr-1" /> : <EyeOff className="h-3 w-3 inline mr-1" />}
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Graph */}
        <div className="flex-1 p-3">
          <TimelineGraph
            years={years}
            selectedYear={selectedYear}
            yearData={filteredYearData}
            onSelectYear={handleSelectYear}
            onSelectNode={handleSelectNode}
            hoveredNodeId={hoveredNodeId}
            onHoverNode={setHoveredNodeId}
          />
        </div>
      </div>

      {/* ─── Right: Detail Panel ───────────────────────────── */}
      <DetailPanel node={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  );
}
