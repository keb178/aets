'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { getAllNodes, getAllEras, getNodesByEra, eraColorMap } from '@/lib/data';

interface StudyData { status: string; notes: string; rating: number; lastStudied: string; }
type StudyMap = Record<string, StudyData>;

export default function StudyLogPage() {
  const nodes = getAllNodes();
  const eras = getAllEras();
  const eraOrder = ['early-ai', 'machine-learning', 'deep-learning', 'transformer', 'llm-agent', 'industrial-ai'];
  const [studyData, setStudyData] = useState<StudyMap>({});
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('aets-study-log');
    if (saved) {
      try { setStudyData(JSON.parse(saved)); } catch {}
    }
  }, []);

  const saveData = (newData: StudyMap) => {
    setStudyData(newData);
    localStorage.setItem('aets-study-log', JSON.stringify(newData));
  };

  const updateNode = (nodeId: string, field: string, value: any) => {
    const current = studyData[nodeId] || { status: 'not_started', notes: '', rating: 0, lastStudied: '' };
    const updated = { ...current, [field]: value, lastStudied: field === 'status' ? new Date().toISOString().split('T')[0] : current.lastStudied };
    saveData({ ...studyData, [nodeId]: updated });
  };

  const clearAll = () => {
    saveData({});
    setShowConfirm(false);
  };

  const stats = useMemo(() => {
    const st = { total: nodes.length, not_started: 0, in_progress: 0, completed: 0, reviewing: 0 };
    nodes.forEach(n => {
      const d = studyData[n.id];
      if (d) { (st as any)[d.status] = (st as any)[d.status] + 1; }
      else st.not_started++;
    });
    return st;
  }, [nodes, studyData]);

  const statusLabel: Record<string, string> = { not_started: '未开始', in_progress: '学习中', completed: '已完成', reviewing: '复习中' };

  const filteredEras = eraOrder.filter(eid => eraFilter === 'all' || eid === eraFilter);

  return (
    <div className="min-h-full">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">学习记录</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">跟踪你的 AI 技术学习进度 · 数据存储在浏览器本地</p>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-6">
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono">总节点</div>
          <div className="text-lg font-bold text-[var(--text-primary)] font-mono">{stats.total}</div>
        </div>
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono">未开始</div>
          <div className="text-lg font-bold text-[#636D83] font-mono">{stats.not_started}</div>
        </div>
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono">学习中</div>
          <div className="text-lg font-bold text-[#6B8FAD] font-mono">{stats.in_progress}</div>
        </div>
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono">已完成</div>
          <div className="text-lg font-bold text-[#85A98F] font-mono">{stats.completed}</div>
        </div>
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono">复习中</div>
          <div className="text-lg font-bold text-[#C4904A] font-mono">{stats.reviewing}</div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-muted)]">技术时代：</span>
          <select value={eraFilter} onChange={e => setEraFilter(e.target.value)}
                  className="bg-[var(--bg-card)] text-[var(--text-primary)] text-xs border border-[var(--border-color)] rounded px-2 py-1.5">
            <option value="all">全部</option>
            {eras.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </div>
        {!showConfirm ? (
          <button onClick={() => setShowConfirm(true)} className="btn-industrial text-xs text-[#C97070]">清除所有记录</button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#C97070]">确定清除？</span>
            <button onClick={clearAll} className="btn-industrial text-xs" style={{ color: '#C97070', borderColor: '#C9707040' }}>确认</button>
            <button onClick={() => setShowConfirm(false)} className="btn-industrial text-xs">取消</button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {filteredEras.map(eraId => {
          const era = eras.find(e => e.id === eraId)!;
          const colors = eraColorMap[eraId];
          const eraNodes = getNodesByEra(eraId);
          return (
            <div key={eraId} className="industrial-panel">
              <div className="px-5 py-3 border-b border-[var(--border-color)] flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: colors.badge }} />
                <span className="text-sm font-semibold" style={{ color: colors.text }}>{era.name}</span>
                <span className="text-[10px] text-[var(--text-muted)] font-mono">{era.period}</span>
                <span className="text-[10px] text-[var(--text-muted)]">{eraNodes.length} 个节点</span>
              </div>
              <div className="divide-y divide-[var(--border-color)]">
                {eraNodes.map(node => {
                  const d = studyData[node.id] || { status: 'not_started', notes: '', rating: 0, lastStudied: '' };
                  return (
                    <div key={node.id} className="px-5 py-3 flex items-start gap-4">
                      <div className="flex items-center gap-2 min-w-[160px] shrink-0">
                        <div className={`w-2 h-2 rounded-full ${d.status === 'not_started' ? 'bg-[#636D83]' : d.status === 'in_progress' ? 'bg-[#6B8FAD]' : d.status === 'completed' ? 'bg-[#85A98F]' : 'bg-[#C4904A]'}`}
                             style={{ opacity: d.status === 'not_started' ? 0.4 : 1 }} />
                        <Link href={`/node/${node.id}`}
                              className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-steel)] no-underline transition-colors">
                          {node.name}
                        </Link>
                      </div>

                      <select value={d.status} onChange={e => updateNode(node.id, 'status', e.target.value)}
                              className="bg-[var(--bg-card)] text-xs border border-[var(--border-color)] rounded px-2 py-1 min-w-[80px]"
                              style={{ color: d.status === 'not_started' ? '#636D83' : d.status === 'in_progress' ? '#6B8FAD' : d.status === 'completed' ? '#85A98F' : '#C4904A' }}>
                        <option value="not_started">未开始</option>
                        <option value="in_progress">学习中</option>
                        <option value="completed">已完成</option>
                        <option value="reviewing">复习中</option>
                      </select>

                      <div className="flex items-center gap-0.5">
                        {[1,2,3,4,5].map(r => (
                          <button key={r} onClick={() => updateNode(node.id, 'rating', r)}
                                  className={`text-sm ${r <= d.rating ? 'text-[#C4904A]' : 'text-[var(--text-muted)]'} hover:text-[#C4904A] transition-colors`}>
                            ★
                          </button>
                        ))}
                      </div>

                      <input type="text" value={d.notes} placeholder="学习笔记..."
                             onChange={e => updateNode(node.id, 'notes', e.target.value)}
                             className="flex-1 min-w-0 bg-transparent text-xs text-[var(--text-secondary)] border-b border-transparent hover:border-[var(--border-color)] focus:border-[var(--accent-steel)] outline-none transition-colors px-1" />

                      {d.lastStudied && <span className="text-[10px] text-[var(--text-muted)] font-mono shrink-0">{d.lastStudied}</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
