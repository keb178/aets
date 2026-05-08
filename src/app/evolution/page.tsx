'use client';

import { useRouter } from 'next/navigation';
import { ReactFlow, Background, Controls, MarkerType } from 'reactflow';
import 'reactflow/dist/style.css';
import { getAllNodes, getAllEdges, eraColorMap } from '@/lib/data';

const eraOrder = ['early-ai', 'machine-learning', 'deep-learning', 'transformer', 'llm-agent', 'industrial-ai'];

export default function EvolutionPage() {
  const router = useRouter();
  const allNodes = getAllNodes();
  const allEdges = getAllEdges();

  const nodesByEra: Record<string, typeof allNodes> = {};
  eraOrder.forEach(e => { nodesByEra[e] = allNodes.filter(n => n.era === e); });

  const flowNodes = allNodes.map((node) => {
    const eraIdx = eraOrder.indexOf(node.era);
    const nodesInEra = nodesByEra[node.era].length;
    const posInEra = nodesByEra[node.era].findIndex(n => n.id === node.id);
    const x = 100 + (nodesInEra > 1 ? (posInEra / (nodesInEra - 1)) * 900 : 0);
    const y = 100 + eraIdx * 160;
    const c = eraColorMap[node.era];
    return {
      id: node.id,
      position: { x, y },
      data: { label: node.name },
      style: {
        background: '#1C2330',
        border: `2px solid ${c.border}`,
        color: '#E4E7EB',
        borderRadius: 8,
        padding: '10px 16px',
        fontSize: 12,
        width: 160,
      },
    };
  });

  const flowEdges = allEdges.map(edge => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    label: edge.label,
    animated: true,
    style: { stroke: '#636D83', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#636D83' } as const,
  }));

  const onNodeClick = (_: any, node: any) => {
    router.push(`/node/${node.id}`);
  };

  return (
    <div className="min-h-full">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">AI 技术演化图谱</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">有向图展示技术之间的继承、突破和替代关系 · 点击节点查看详情</p>
      </div>
      <div style={{ width: '100%', height: 'calc(100vh - 200px)' }} className="industrial-panel">
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          onNodeClick={onNodeClick}
          fitView
          attributionPosition="bottom-left"
          minZoom={0.3}
          maxZoom={2}
        >
          <Background color="#2D3648" gap={20} />
          <Controls style={{ background: '#1C2330', border: '1px solid #2D3648', color: '#E4E7EB' }} />
        </ReactFlow>
      </div>
      <div className="mt-4 flex items-center gap-6 text-xs text-[var(--text-muted)] flex-wrap">
        <span className="font-medium text-[var(--text-secondary)]">图例：</span>
        {eraOrder.map((eraId) => {
          const c = eraColorMap[eraId];
          const labels: Record<string, string> = { 'early-ai': '早期AI', 'machine-learning': 'ML', 'deep-learning': 'DL', 'transformer': 'Transformer', 'llm-agent': 'LLM/Agent', 'industrial-ai': '工业AI' };
          return <div key={eraId} className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{ background: c.badge, opacity: 0.8 }} /><span>{labels[eraId]}</span></div>;
        })}
        <span className="ml-4 text-[var(--text-muted)]">· 箭头方向 = 技术演进方向</span>
      </div>
    </div>
  );
}
