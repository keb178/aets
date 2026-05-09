"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EVENT_TYPES } from "@/lib/constants";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

// ─── Types ──────────────────────────────────────────────────
export interface GraphNodeDatum {
  id: string;
  type: "year" | "event" | "entity";
  label: string;
  sublabel?: string;
  entityType?: string;
  importanceScore?: number;
  color: string;
  data?: any;
  x?: number;
  y?: number;
  w?: number;
}

interface TimelineGraphProps {
  years: number[];
  selectedYear: number | null;
  yearData: Record<number, any[]>;
  onSelectYear: (year: number | null) => void;
  onSelectNode: (node: GraphNodeDatum | null) => void;
  hoveredNodeId: string | null;
  onHoverNode: (id: string | null) => void;
}

// ─── Color system ───────────────────────────────────────────
const COLORS: Record<string, { bar: string; bg: string; text: string; subtext: string }> = {
  event:   { bar: "#3b82f6", bg: "rgba(59,130,246,0.12)", text: "#93c5fd", subtext: "#64748b" },
  theory:  { bar: "#8b5cf6", bg: "rgba(139,92,246,0.12)", text: "#c4b5fd", subtext: "#64748b" },
  paper:   { bar: "#8b5cf6", bg: "rgba(139,92,246,0.12)", text: "#c4b5fd", subtext: "#64748b" },
  model:   { bar: "#22c55e", bg: "rgba(34,197,94,0.12)", text: "#86efac", subtext: "#64748b" },
  person:  { bar: "#f59e0b", bg: "rgba(245,158,11,0.14)", text: "#fcd34d", subtext: "#64748b" },
  company: { bar: "#ef4444", bg: "rgba(239,68,68,0.12)", text: "#fca5a5", subtext: "#64748b" },
  tool:    { bar: "#14b8a6", bg: "rgba(20,184,166,0.12)", text: "#5eead4", subtext: "#64748b" },
  github_project: { bar: "#6b7280", bg: "rgba(107,114,128,0.12)", text: "#d1d5db", subtext: "#64748b" },
  concept: { bar: "#6366f1", bg: "rgba(99,102,241,0.12)", text: "#a5b4fc", subtext: "#64748b" },
  dataset: { bar: "#ec4899", bg: "rgba(236,72,153,0.12)", text: "#f472b6", subtext: "#64748b" },
};

const TYPE_EVENT_COLORS: Record<string, string> = {
  theory: "theory", paper: "paper", model_release: "model",
  product_launch: "event", breakthrough: "event", open_source: "open-source",
  tool_launch: "tool", funding: "event", policy: "event",
};

function getColors(type: string, entityType?: string) {
  const key = entityType || TYPE_EVENT_COLORS[type] || type;
  return COLORS[key as keyof typeof COLORS] || COLORS.event;
}

// ─── SVG Icon paths ─────────────────────────────────────────
const ICONS: Record<string, string> = {
  event:   "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  paper:   "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  model:   "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
  person:  "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z",
  company: "M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3h8v-3",
  tool:    "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  github:  "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
  dataset: "M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4",
};

function getIcon(type: string, entityType?: string): string {
  if (entityType && ICONS[entityType]) return ICONS[entityType];
  if (ICONS[type]) return ICONS[type];
  return ICONS.event;
}

// ─── CJK-aware text measurement ─────────────────────────────
function isCJK(ch: string): boolean {
  const cp = ch.codePointAt(0)!;
  return (cp >= 0x4e00 && cp <= 0x9fff)   // CJK Unified
      || (cp >= 0x3400 && cp <= 0x4dbf)   // CJK Ext-A
      || (cp >= 0x3000 && cp <= 0x303f)   // CJK Symbols
      || (cp >= 0xff00 && cp <= 0xffef)   // Fullwidth forms
      || (cp >= 0x2e80 && cp <= 0x2fdf)   // CJK Radicals
      || (cp >= 0x3040 && cp <= 0x30ff);  // Hiragana / Katakana
}

function textPixelWidth(text: string, fontSize: number): number {
  let w = 0;
  for (const ch of text) {
    w += isCJK(ch) ? fontSize : fontSize * 0.55;
  }
  return Math.round(w);
}

// ─── Layout constants ───────────────────────────────────────
const SVG_W = 1100;
const SVG_H = 650;
const SVG_PAD = 40;
const TIMELINE_Y = 570;
const YEAR_NODE_R = 22;
const EXPAND_CENTER_Y = 320;
const NODE_H = 36;
const NODE_MIN_W = 100;
const NODE_MAX_W = 155;
const NODE_GAP_X = 10;
const NODE_GAP_Y = 12;
const FONT_SIZE = 10;

function calcNodeWidth(label: string): number {
  const textW = textPixelWidth(label, FONT_SIZE);
  // 28px icon area + text + 12px right padding
  return Math.round(Math.max(NODE_MIN_W, Math.min(NODE_MAX_W, textW + 40)));
}

// ─── Layout ─────────────────────────────────────────────────
function layoutRow(nodes: GraphNodeDatum[], centerX: number, baseY: number): number {
  if (nodes.length === 0) return baseY;
  const totalW = nodes.reduce((s, n) => s + n.w! + NODE_GAP_X, -NODE_GAP_X);
  let sx = centerX - totalW / 2;
  if (sx < SVG_PAD) sx = SVG_PAD;
  nodes.forEach((node) => {
    node.x = sx + node.w! / 2;
    node.y = baseY;
    sx += node.w! + NODE_GAP_X;
  });
  return baseY + NODE_H + NODE_GAP_Y;
}

function layoutWrapRows(nodes: GraphNodeDatum[], centerX: number, baseY: number, maxW: number): number {
  if (nodes.length === 0) return baseY;
  const rows: GraphNodeDatum[][] = [];
  let cur: GraphNodeDatum[] = [];
  let rw = 0;
  for (const node of nodes) {
    const gap = cur.length > 0 ? NODE_GAP_X : 0;
    if (rw + gap + node.w! > maxW && cur.length > 0) {
      rows.push(cur);
      cur = [];
      rw = 0;
    }
    cur.push(node);
    rw += (cur.length > 1 ? NODE_GAP_X : 0) + node.w!;
  }
  if (cur.length > 0) rows.push(cur);
  let y = baseY;
  for (const row of rows) y = layoutRow(row, centerX, y);
  return y;
}

function computeLayout(
  _year: number,
  events: any[],
  yearX: number,
): { nodes: GraphNodeDatum[]; links: { from: string; to: string; type: string; relationType?: string }[] } {
  const eventNodes: GraphNodeDatum[] = [];
  const entityNodes: GraphNodeDatum[] = [];
  const links: { from: string; to: string; type: string; relationType?: string }[] = [];
  const entitySet = new Set<string>();

  events.forEach((evt: any) => {
    const evtNodeId = `event-${evt.id}`;
    const typeColor = TYPE_EVENT_COLORS[evt.eventType] || "event";
    const typeLabel = EVENT_TYPES.find((t: any) => t.value === evt.eventType)?.label || evt.eventType;
    const label = evt.title.length > 12 ? evt.title.slice(0, 10) + "…" : evt.title;
    const w = calcNodeWidth(label);

    eventNodes.push({
      id: evtNodeId, type: "event", label, sublabel: typeLabel,
      importanceScore: evt.importanceScore, color: typeColor, data: evt, w,
    });

    (evt.entities || []).forEach((ee: any) => {
      const entId = `entity-${ee.entity.id}`;
      if (!entitySet.has(entId)) {
        entitySet.add(entId);
        const name = ee.entity.name || "";
        const entLabel = name.length > 10 ? name.slice(0, 8) + "…" : name;
        const ew = calcNodeWidth(entLabel);
        entityNodes.push({
          id: entId, type: "entity", label: entLabel,
          sublabel: ee.entity.entityType, entityType: ee.entity.entityType,
          color: ee.entity.entityType || "concept", data: ee.entity, w: ew,
        });
      }
      links.push({ from: evtNodeId, to: entId, type: "event-entity", relationType: ee.relationType });
    });
  });

  if (eventNodes.length === 0 && entityNodes.length === 0) return { nodes: [], links: [] };

  const usable = SVG_W - SVG_PAD * 2;
  const eventEndY = layoutWrapRows(eventNodes, yearX, EXPAND_CENTER_Y - 70, usable);
  layoutWrapRows(entityNodes, yearX, eventEndY + 8, usable);

  return { nodes: [...eventNodes, ...entityNodes], links };
}

// ─── Component ──────────────────────────────────────────────
export default function TimelineGraph({
  years, selectedYear, yearData,
  onSelectYear, onSelectNode, hoveredNodeId, onHoverNode,
}: TimelineGraphProps) {
  const [layoutCache, setLayoutCache] = useState<Record<string, { nodes: GraphNodeDatum[]; links: any[] }>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  // Zoom/Pan state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  // Hover card state
  const [hoverCard, setHoverCard] = useState<{ node: GraphNodeDatum; mx: number; my: number } | null>(null);

  const centerX = SVG_W / 2;
  const yearSpacing = years.length <= 6
    ? (SVG_W - 160) / (years.length - 1 || 1)
    : Math.min(140, (SVG_W - 120) / (years.length - 1 || 1));
  const yearStartX = (SVG_W - yearSpacing * (years.length - 1)) / 2;

  function computeYearX(idx: number) { return yearStartX + idx * yearSpacing; }

  useEffect(() => {
    if (!selectedYear || !yearData[selectedYear]) { setLayoutCache({}); return; }
    const yx = computeYearX(years.indexOf(selectedYear));
    const layout = computeLayout(selectedYear, yearData[selectedYear], yx);
    requestAnimationFrame(() => setLayoutCache({ [selectedYear]: layout }));
  }, [selectedYear, yearData, years]);

  const currentLayout = selectedYear ? layoutCache[selectedYear] : null;

  function getBezierPath(x1: number, y1: number, x2: number, y2: number) {
    const midY = y1 + (y2 - y1) * 0.4 - 20;
    return { d: `M ${x1} ${y1} Q ${(x1+x2)/2} ${midY}, ${x2} ${y2}` };
  }

  const nodePositions = currentLayout?.nodes.reduce<Record<string, { x: number; y: number }>>((acc, n) => {
    acc[n.id] = { x: n.x || centerX, y: n.y || EXPAND_CENTER_Y };
    return acc;
  }, {}) || {};

  // ─── Zoom ──────────────────────────────────────────────
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const delta = e.deltaY > 0 ? -0.12 : 0.12;
    const newZoom = Math.min(3, Math.max(0.5, zoom + delta));
    // Zoom towards cursor
    const scale = newZoom / zoom;
    setPan(prev => ({
      x: mx - scale * (mx - prev.x),
      y: my - scale * (my - prev.y),
    }));
    setZoom(newZoom);
  }, [zoom]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  }, [pan]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging) return;
    setPan({
      x: dragStart.current.panX + (e.clientX - dragStart.current.x),
      y: dragStart.current.panY + (e.clientY - dragStart.current.y),
    });
  }, [dragging]);

  const handleMouseUp = useCallback(() => setDragging(false), []);

  const resetView = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  // ─── Hover card helpers ────────────────────────────────
  function handleNodeHover(node: GraphNodeDatum, e: React.MouseEvent) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    onHoverNode(node.id);
    setHoverCard({ node, mx: e.clientX - rect.left + 16, my: e.clientY - rect.top - 10 });
  }
  function handleNodeLeave() {
    onHoverNode(null);
    setHoverCard(null);
  }

  // ─── Render ────────────────────────────────────────────
  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-xl bg-[#060a10] border border-[#1e293b] select-none"
      style={{ height: SVG_H + "px", cursor: dragging ? "grabbing" : "grab" }}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* ─── Background effects ─────────────────────────── */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" style={{ pointerEvents: "none" }}>
        <defs>
          <pattern id="dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="#60a5fa"/>
          </pattern>
          <radialGradient id="bg-glow">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.06"/>
            <stop offset="100%" stopColor="transparent"/>
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-grid)"/>
        <rect width="100%" height="100%" fill="url(#bg-glow)"/>
      </svg>

      {/* ─── Zoom controls ──────────────────────────────── */}
      <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1">
        <button
          onClick={() => setZoom(z => Math.min(3, z + 0.2))}
          className="p-1.5 rounded-lg bg-[#1e293b]/80 text-[#94a3b8] hover:bg-[#334155] hover:text-white transition-colors"
          title="放大"
        ><ZoomIn className="h-4 w-4"/></button>
        <button
          onClick={() => setZoom(z => Math.max(0.5, z - 0.2))}
          className="p-1.5 rounded-lg bg-[#1e293b]/80 text-[#94a3b8] hover:bg-[#334155] hover:text-white transition-colors"
          title="缩小"
        ><ZoomOut className="h-4 w-4"/></button>
        <button
          onClick={resetView}
          className="p-1.5 rounded-lg bg-[#1e293b]/80 text-[#94a3b8] hover:bg-[#334155] hover:text-white transition-colors"
          title="重置视图"
        ><RotateCcw className="h-4 w-4"/></button>
      </div>

      {/* Zoom indicator */}
      <div className="absolute bottom-4 left-4 z-30 text-[10px] text-[#475569]">
        {Math.round(zoom * 100)}%
      </div>

      {/* ─── Main SVG (zoom/panned) ─────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
          transformOrigin: "0 0",
          transition: dragging ? "none" : undefined,
        }}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full h-full"
          style={{ background: "transparent" }}
        >
          {/* Glow under active year */}
          <defs>
            <radialGradient id="year-glow">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.12"/>
              <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.04"/>
              <stop offset="100%" stopColor="transparent"/>
            </radialGradient>
            <linearGradient id="timeline-grad" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#1e293b"/>
              <stop offset="50%" stopColor="#3b82f6"/>
              <stop offset="100%" stopColor="#1e293b"/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {selectedYear && (() => {
            const yx = computeYearX(years.indexOf(selectedYear));
            return <rect x={yx - 300} y={EXPAND_CENTER_Y - 200} width={600} height={400} fill="url(#year-glow)" rx={200} style={{pointerEvents:"none"}}/>;
          })()}

          {/* Timeline line */}
          <line x1={yearStartX - 30} y1={TIMELINE_Y}
            x2={yearStartX + (years.length - 1) * yearSpacing + 30} y2={TIMELINE_Y}
            stroke="url(#timeline-grad)" strokeWidth="1.5"/>

          {/* Connection links */}
          {currentLayout?.links.map((link, i) => {
            const fp = nodePositions[link.from];
            const tp = nodePositions[link.to];
            if (!fp || !tp) return null;
            const hi = hoveredNodeId === link.from || hoveredNodeId === link.to;
            const bp = getBezierPath(fp.x, fp.y, tp.x, tp.y);
            return (
              <g key={`link-${i}`}>
                <motion.path d={bp.d} fill="none"
                  stroke={hi ? "#60a5fa" : "#1e293b"}
                  strokeWidth={hi ? 1 : 0.4}
                  strokeDasharray={hi ? "4,2" : "2,4"}
                  opacity={hi ? 0.7 : 0.3}
                  initial={{pathLength:0}} animate={{pathLength:1}}
                  transition={{duration:0.5, delay:i*0.02, ease:"easeOut"}}/>
              </g>
            );
          })}

          {/* Event/Entity nodes */}
          <AnimatePresence>
            {currentLayout?.nodes.map((node, i) => {
              const pos = nodePositions[node.id];
              if (!pos) return null;
              const colors = getColors(node.color, node.entityType);
              const w = node.w || NODE_MIN_W;
              const h = NODE_H;
              const yx = computeYearX(years.indexOf(selectedYear!));
              const isHovered = hoveredNodeId === node.id;

              return (
                <motion.g key={node.id}
                  initial={{opacity:0, scale:0.3, x: yx - w/2, y: TIMELINE_Y}}
                  animate={{opacity:1, scale:1, x: pos.x - w/2, y: pos.y - h/2}}
                  exit={{opacity:0, scale:0.3, x: yx - w/2, y: TIMELINE_Y}}
                  transition={{type:"spring", stiffness:200, damping:22, delay:i*0.03}}
                  style={{cursor:"pointer"}}
                  onClick={() => onSelectNode(node)}
                  onMouseEnter={(e) => handleNodeHover(node, e)}
                  onMouseMove={(e) => {
                    const rect = containerRef.current?.getBoundingClientRect();
                    if (rect) setHoverCard(prev => prev ? {...prev, mx: e.clientX - rect.left + 16, my: e.clientY - rect.top - 10} : null);
                  }}
                  onMouseLeave={handleNodeLeave}
                >
                  {/* Shadow */}
                  <rect x={1} y={2} width={w} height={h} rx={8}
                    fill="#000" opacity={isHovered ? 0.3 : 0.15}/>
                  {/* Background */}
                  <motion.rect x={0} y={0} width={w} height={h} rx={8}
                    fill={colors.bg}
                    stroke={isHovered ? colors.bar : "rgba(255,255,255,0.05)"}
                    strokeWidth={isHovered ? 1.5 : 0.5}
                    animate={{
                      scale: isHovered ? 1.06 : 1,
                      y: isHovered ? -3 : 0,
                    }}
                    transition={{type:"spring", stiffness:300, damping:20}}/>
                  {/* Left accent */}
                  <rect x={0} y={3} width={3} height={h-6} rx={1.5} fill={colors.bar} opacity={0.9}/>
                  {/* Icon */}
                  <g transform={`translate(12, ${h/2-7})`}>
                    <path d={getIcon(node.type, node.entityType)} fill="none"
                      stroke={isHovered ? colors.bar : colors.text}
                      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </g>
                  {/* Label */}
                  <text x={28} y={h/2+(node.sublabel?0:1)}
                    fill={isHovered ? "#ffffff" : colors.text}
                    fontSize={node.label.length > 8 ? "8.5" : "9.5"}
                    fontWeight={isHovered ? "600" : "500"}
                    fontFamily="system-ui, sans-serif" dominantBaseline="central">
                    {node.label}
                  </text>
                  {/* Sublabel */}
                  {node.sublabel && (
                    <text x={28} y={h/2+13} fill={colors.subtext}
                      fontSize="7" fontFamily="system-ui, sans-serif" dominantBaseline="central">
                      {node.sublabel}
                    </text>
                  )}
                  {/* Glow on hover */}
                  {isHovered && (
                    <rect x={0} y={0} width={w} height={h} rx={8}
                      fill="none" stroke={colors.bar} strokeWidth="2" opacity="0.3"
                      filter="url(#glow)"/>
                  )}
                </motion.g>
              );
            })}
          </AnimatePresence>

          {/* Year nodes */}
          {years.map((year, idx) => {
            const x = computeYearX(idx);
            const sel = selectedYear === year;
            const hasData = yearData[year]?.length > 0;

            return (
              <g key={year} style={{cursor:"pointer"}}
                transform={`translate(${x}, ${TIMELINE_Y})`}
                onClick={() => onSelectYear(sel ? null : year)}
                onMouseEnter={() => onHoverNode(`year-${year}`)}
                onMouseLeave={() => onHoverNode(null)}
              >
                {sel && (<>
                  <motion.circle cx={0} cy={0} r={YEAR_NODE_R+10}
                    fill="none" stroke="#3b82f6" strokeWidth="0.5"
                    initial={{opacity:0,scale:0.5}}
                    animate={{opacity:[0.15,0.3,0.15],scale:1,rotate:360}}
                    transition={{duration:3,repeat:Infinity,ease:"linear"}}/>
                  <motion.circle cx={0} cy={0} r={YEAR_NODE_R+18}
                    fill="none" stroke="#3b82f6" strokeWidth="0.3"
                    initial={{opacity:0,scale:0.3}}
                    animate={{opacity:[0.08,0.2,0.08],scale:1,rotate:-360}}
                    transition={{duration:4,repeat:Infinity,ease:"linear"}}/>
                </>)}
                <motion.circle cx={0} cy={0}
                  r={sel ? YEAR_NODE_R+2 : (hasData ? YEAR_NODE_R : YEAR_NODE_R-3)}
                  fill={sel ? "#1e40af" : (hasData ? "#0f172a" : "#060a10")}
                  stroke={sel ? "#60a5fa" : (hoveredNodeId===`year-${year}`?"#3b82f6":"#1e293b")}
                  strokeWidth={sel ? 2 : (hasData ? 1 : 0.5)}
                  animate={{scale:hoveredNodeId===`year-${year}`?1.1:1}}
                  transition={{type:"spring",stiffness:300,damping:20}}/>
                <text y={1} textAnchor="middle" dominantBaseline="central"
                  fill={sel?"#ffffff":(hoveredNodeId===`year-${year}`?"#e2e8f0":"#475569")}
                  fontSize={sel?"13":"10.5"}
                  fontWeight={sel?"600":"400"}
                  fontFamily="system-ui, sans-serif">
                  {year}
                </text>
              </g>
            );
          })}

          {/* Empty state */}
          {!selectedYear && (<>
            <text x={centerX} y={EXPAND_CENTER_Y-40}
              textAnchor="middle" fill="#334155" fontSize="20" fontWeight="500"
              fontFamily="system-ui, sans-serif">
              AI 知识探索图谱
            </text>
            <text x={centerX} y={EXPAND_CENTER_Y-12}
              textAnchor="middle" fill="#475569" fontSize="11"
              fontFamily="system-ui, sans-serif">
              点击时间轴上的年份，展开对应的事件、模型、论文、人物和公司
            </text>
            {/* Pulse arrow hint */}
            <motion.g
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <text x={centerX} y={EXPAND_CENTER_Y + 18}
                textAnchor="middle" fill="#3b82f6" fontSize="14">
                ↓
              </text>
            </motion.g>
          </>)}
        </svg>
      </div>

      {/* ─── Hover preview card ──────────────────────────── */}
      <AnimatePresence>
        {hoverCard && !dragging && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.15 }}
            className="absolute z-40 pointer-events-none"
            style={{ left: hoverCard.mx, top: hoverCard.my, maxWidth: "220px" }}
          >
            <div className="bg-[#0f172a] border border-[#334155] rounded-lg p-3 shadow-xl shadow-black/50">
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`w-2 h-2 rounded-full`}
                  style={{ background: getColors(hoverCard.node.color, hoverCard.node.entityType).bar }}/>
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider">
                  {hoverCard.node.sublabel || hoverCard.node.type}
                </span>
                {hoverCard.node.importanceScore != null && (
                  <span className="text-[10px] ml-auto text-amber-400">★{hoverCard.node.importanceScore}</span>
                )}
              </div>
              <p className="text-sm font-medium text-[#e2e8f0] leading-snug">
                {hoverCard.node.data?.title || hoverCard.node.data?.name || hoverCard.node.label}
              </p>
              {hoverCard.node.data?.summary && (
                <p className="mt-1 text-[11px] text-[#94a3b8] leading-relaxed line-clamp-3">
                  {hoverCard.node.data.summary}
                </p>
              )}
              <p className="mt-2 text-[10px] text-[#60a5fa]">点击查看详情 →</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
