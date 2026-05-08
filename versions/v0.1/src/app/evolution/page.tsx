'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ReactFlow, Background, BackgroundVariant, Controls, MarkerType, useNodesState, useEdgesState } from 'reactflow';
import 'reactflow/dist/style.css';
import { getAllNodes, getAllEdges, eraColorMap } from '@/lib/data';

export default function EvolutionPage() {
  const router = useRouter();
  const dataNodes = getAllNodes();
  const dataEdges = getAllEdges();

  const eraOrder = ['early-ai','machine-learning','deep-learning','transformer','llm-agent','industrial-ai'];
  const eraNames: Record<string, string> = { 'early-ai':'早期AI','machine-learning':'机器学习','deep-learning':'深度学习','transformer':'Transformer','llm-agent':'大模型/Agent','industrial-ai':'工业AI' };

  const nodeCounts: Record<string, number> = {};
  dataNodes.forEach(n => { nodeCounts[n.era] = (nodeCounts[n.era] || 0) + 1; });

  const initialNodes = dataNodes.map((node, i) => {
    const idx = eraOrder.indexOf(node.era);
    const posInEra = dataNodes.filter(n => n.era === node.era).indexOf(node);
    const colors = eraColorMap[node.era];
    return {
      id: node.id,
      type: 'default',
      position: { x: 50 + posInEra * 220, y: 50 + idx * 160 },
      data: { label: node.name },
      style: {
        background: '#1C2330',
        color: '#E4E7EB',
        border: `2px solid ${colors.border}`,
        borderRadius: 8,
        padding: '8px 14px',
        fontSize: 12,
        fontWeight: 500,
        cursor: 'pointer',
      },
    };
  });

  const initialEdges = dataEdges.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    animated: true,
    style: { stroke: '#8B95A9', strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#8B95A9', width: 15, height: 15 },
    labelStyle: { fill: '#636D83', fontSize: 10 },
    labelBgStyle: { fill: '#0E1217', fillOpacity: 0.8 },
    labelBgPadding: [4, 2] as [number, number],
    labelBgBorderRadius: 2,
  }));

  const [nodes, _, onNodesChange] = useNodesState(initialNodes);
  const [edges, __, onEdgesChange] = useEdgesState(initialEdges);

  const onNodeClick = useCallback((event: any, node: any) => {
    router.push(`/node/${node.id}`);
  }, [router]);

  const defaultEdgeOptions = { style: { strokeWidth: 1.5 } };

  return (
    <div style={{ height: 'calc(100vh - 100px)' }}>
      <div className="mb-4">
        <h1 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">AI 技术演化图谱</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">节点和有向边展示技术之间的继承、突破和替代关系</p>
      </div>
      <div className="industrial-panel" style={{ height: 'calc(100vh - 180px)', position: 'relative' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          defaultEdgeOptions={defaultEdgeOptions}
          fitView
          minZoom={0.3}
          maxZoom={2}
          style={{ background: '#0E1217' }}
        >
          <Background variant="dots" gap={20} size={1} bgColor="#0E1217" />
          <Controls style={{ background: '#1C2330', border: '1px solid #2D3648', color: '#E4E7EB', borderRadius: 6 }} />
        </ReactFlow>

        {/* Era lane labels */}
        {eraOrder.map((eraId, idx) => (
          <div key={eraId}
            className="absolute text-xs font-mono tracking-wider pointer-events-none opacity-50"
            style={{ left: 8, top: 40 + idx * 160, color: eraColorMap[eraId].badge }}>
            {eraNames[eraId]}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs text-[var(--text-muted)] flex-wrap">
        <span>图例：</span>
        {eraOrder.map(eraId => (
          <div key={eraId} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ background: eraColorMap[eraId].badge }} />
            <span>{eraNames[eraId]} ({nodeCounts[eraId] || 0})</span>
          </div>
        ))}
        <span className="ml-4">| 箭头方向 = 技术演进方向 | 拖动图谱 · 滚轮缩放</span>
      </div>
    </div>
  );
}
