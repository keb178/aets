'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { getAllEras, getNodesByEra, getInfluenceSize, eraColorMap, getAllNodes } from '@/lib/data';

function TimelineContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const eras = getAllEras();
  const allNodes = getAllNodes();
  const scrollRef = useRef<HTMLDivElement>(null);
  const eraOrder = ['early-ai', 'machine-learning', 'deep-learning', 'transformer', 'llm-agent', 'industrial-ai'];
  const MIN_NODE_SPACING = 180;
  const ERA_LABEL_WIDTH = 200;

  useEffect(() => {
    const targetEra = searchParams.get('era');
    if (targetEra && scrollRef.current) {
      const el = document.getElementById(`era-section-${targetEra}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [searchParams]);

  return (
    <div className="min-h-full">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">AI 技术发展时间轴</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">横向滚动浏览 6 大 AI 时代 · 点击任意技术节点查看详情</p>
      </div>
      <div ref={scrollRef} className="overflow-x-auto overflow-y-hidden" style={{ height: 'calc(100vh - 200px)' }}>
        <div className="relative inline-flex h-full" style={{ minWidth: '100%' }}>
          <div className="flex flex-col w-full h-full">
            {eraOrder.map((eraId) => {
              const era = eras.find(e => e.id === eraId)!;
              const eraNodes = getNodesByEra(eraId);
              const colors = eraColorMap[eraId];
              const rowWidth = Math.max(1200, eraNodes.length * MIN_NODE_SPACING + ERA_LABEL_WIDTH + 200);
              return (
                <div key={eraId} id={`era-section-${eraId}`}
                     className="relative flex-shrink-0 border-b border-[var(--border-color)]"
                     style={{ height: `${100 / 6}%`, minHeight: 120 }}>
                  <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-center items-start pl-6 z-10" style={{ width: ERA_LABEL_WIDTH }}>
                    <div className="text-xs font-bold tracking-wider uppercase" style={{ color: colors.badge }}>{era.period}</div>
                    <div className="text-sm font-semibold text-[var(--text-primary)] mt-1">{era.name}</div>
                    <div className="text-[10px] text-[var(--text-muted)] mt-1 leading-snug max-w-[170px]">{era.description}</div>
                  </div>
                  <div className="absolute left-0 right-0" style={{ top: '50%', height: 2 }}>
                    <div className="w-full h-full" style={{ background: `linear-gradient(90deg, ${colors.border}22 0%, ${colors.border}44 50%, ${colors.border}22 100%)` }} />
                  </div>
                  <div className="absolute flex items-center" style={{ left: ERA_LABEL_WIDTH, top: 0, right: 0, bottom: 0 }}>
                    <div className="flex items-center gap-0" style={{ paddingLeft: 80, minWidth: rowWidth - ERA_LABEL_WIDTH }}>
                      {eraNodes.map((node) => {
                        const size = getInfluenceSize(node.influence);
                        const isKeyNode = node.influence >= 9;
                        return (
                          <div key={node.id} className="flex flex-col items-center cursor-pointer group flex-shrink-0 node-card"
                               style={{ marginRight: Math.max(60, MIN_NODE_SPACING - size * 0.3) }}
                               onClick={() => router.push(`/node/${node.id}`)}>
                            <div className={`rounded-full flex items-center justify-center transition-all duration-300 ${isKeyNode ? 'node-glow' : ''}`}
                                 style={{ width: size, height: size, border: `2px solid ${colors.border}`, background: `radial-gradient(circle at 35% 35%, ${colors.border}18, ${colors.badge}22)` }}>
                              <div className="rounded-full node-breathe" style={{ width: size * 0.5, height: size * 0.5, background: `radial-gradient(circle, ${colors.border} 0%, ${colors.badge}44 100%)` }} />
                            </div>
                            <div className="text-[10px] text-[var(--text-muted)] font-mono mt-1.5">{node.year}</div>
                            <div className="text-xs text-center mt-0.5 px-1 leading-tight transition-colors duration-200 group-hover:text-white"
                                 style={{ color: 'var(--text-secondary)', maxWidth: size + 40, fontWeight: node.influence >= 8 ? 500 : 400 }}>
                              {node.name}
                            </div>
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded text-xs hidden group-hover:block whitespace-nowrap z-20"
                                 style={{ background: 'var(--bg-card)', border: `1px solid ${colors.border}`, color: 'var(--text-primary)', maxWidth: 280, whiteSpace: 'normal' }}>
                              <div className="font-medium mb-1" style={{ color: colors.border }}>{node.name}</div>
                              <div className="text-[var(--text-secondary)] leading-snug">{node.summary}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="absolute top-0 left-0 right-0 h-1 flex z-20" style={{ left: ERA_LABEL_WIDTH }}>
            {eraOrder.map((eraId) => {
              const eraNodes = getNodesByEra(eraId);
              const rowWidth = Math.max(1200, eraNodes.length * MIN_NODE_SPACING + ERA_LABEL_WIDTH + 200);
              return <div key={eraId} style={{ width: rowWidth - ERA_LABEL_WIDTH, background: eraColorMap[eraId].badge, opacity: 0.6 }} />;
            })}
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-6 text-xs text-[var(--text-muted)] flex-wrap">
        <span className="font-medium text-[var(--text-secondary)]">图例：</span>
        {eraOrder.map((eraId) => {
          const era = eras.find(e => e.id === eraId)!;
          return (
            <div key={eraId} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: eraColorMap[eraId].badge }} />
              <span>{era.name}</span>
            </div>
          );
        })}
        <span className="ml-4 text-[var(--text-muted)]">· 节点大小代表技术影响力</span>
      </div>
      <div className="mt-3 text-xs text-[var(--text-muted)]">共 {allNodes.length} 个技术节点 · {eras.length} 个技术时代</div>
    </div>
  );
}

export default function TimelinePage() {
  return <Suspense fallback={<div className="p-8 text-[var(--text-secondary)]">加载时间轴...</div>}><TimelineContent /></Suspense>;
}
