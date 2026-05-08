'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { getAllNodes, getAllEras, getNodesByEra, eraColorMap } from '@/lib/data';

const STORAGE_KEY = 'aets-study-log';

interface StudyEntry {
  status: string;
  notes: string;
  rating: number;
  lastStudied: string;
}

function loadData(): Record<string, StudyEntry> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch { return {}; }
}

function saveData(data: Record<string, StudyEntry>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function StudyLogPage() {
  const router = useRouter();
  const allNodes = getAllNodes();
  const eras = getAllEras();
  const [studyData, setStudyData] = useState<Record<string, StudyEntry>>({});
  const [eraFilter, setEraFilter] = useState('all');

  useEffect(() => { setStudyData(loadData()); }, []);

  const updateNode = (nodeId: string, key: keyof StudyEntry, value: any) => {
    const current = loadData();
    current[nodeId] = { ...current[nodeId] || { status: 'not_started', notes: '', rating: 0, lastStudied: '' }, [key]: value, lastStudied: new Date().toISOString().split('T')[0] };
    saveData(current);
    setStudyData({ ...current });
  };

  const eraOrder = ['early-ai','machine-learning','deep-learning','transformer','llm-agent','industrial-ai'];
  const statusLabel: Record<string, string> = { not_started: '未开始', in_progress: '学习中', completed: '已完成', reviewing: '复习中' };
  const statusClass: Record<string, string> = { not_started: 'status-not_started', in_progress: 'status-in_progress', completed: 'status-completed', reviewing: 'status-reviewing' };

  const stats = useMemo(() => {
    const d = loadData();
    const counts = { total: allNodes.length, not_started: 0, in_progress: 0, completed: 0, reviewing: 0 };
    allNodes.forEach(n => {
      const s = d[n.id]?.status || 'not_started';
      counts[s as keyof typeof counts] = (counts[s as keyof typeof counts] || 0) + 1;
    });
    return counts;
  }, [studyData, allNodes]);

  const filteredEras = eraOrder.filter(e => eraFilter === 'all' || eraFilter === e);

  const clearAll = () => {
    if (window.confirm('确定清除所有学习记录？此操作不可恢复。')) {
      localStorage.removeItem(STORAGE_KEY);
      setStudyData({});
    }
  };

  return (
    <div className="min-h-full">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">学习记录</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">跟踪你的 AI 技术学习进度</p>
        </div>
        <button onClick={clearAll} className="btn-industrial text-xs" style={{ color: '#C97070' }}>清除全部记录</button>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-6">
        <div className="industrial-panel p-3 text-center"><div className="text-xs text-[var(--text-muted)]">全部节点</div><div className="text-lg font-bold text-[var(--text-primary)] font-mono">{stats.total}</div></div>
        <div className="industrial-panel p-3 text-center"><div className="text-xs text-[var(--text-muted)]">未开始</div><div className="text-lg font-bold font-mono status-not_started">{stats.not_started}</div></div>
        <div className="industrial-panel p-3 text-center"><div className="text-xs text-[var(--text-muted)]">学习中</div><div className="text-lg font-bold font-mono status-in_progress">{stats.in_progress}</div></div>
        <div className="industrial-panel p-3 text-center"><div className="text-xs text-[var(--text-muted)]">已完成</div><div className="text-lg font-bold font-mono status-completed">{stats.completed}</div></div>
        <div className="industrial-panel p-3 text-center"><div className="text-xs text-[var(--text-muted)]">复习中</div><div className="text-lg font-bold font-mono status-reviewing">{stats.reviewing}</div></div>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span className="text-xs text-[var(--text-muted)]">时代筛选：</span>
        <select value={eraFilter} onChange={e => setEraFilter(e.target.value)}
          className="bg-[var(--bg-hover)] border border-[var(--border-color)] rounded px-3 py-1.5 text-xs text-[var(--text-primary)] outline-none">
          <option value="all">全部时代</option>
          {eras.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
      </div>

      {filteredEras.map(eraId => {
        const era = eras.find(e => e.id === eraId)!;
        const eraNodes = getNodesByEra(eraId);
        const colors = eraColorMap[eraId];
        return (
          <div key={eraId} className="industrial-panel mb-4">
            <div className="px-4 py-3 border-b border-[var(--border-color)] flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ background: colors.badge }} />
              <span className="text-sm font-semibold" style={{ color: colors.text }}>{era.name}</span>
              <span className="text-[10px] text-[var(--text-muted)] font-mono">{era.period}</span>
              <span className="text-[10px] text-[var(--text-muted)]">· {eraNodes.length} 个节点</span>
            </div>
            {eraNodes.map(node => {
              const entry = studyData[node.id] || { status: 'not_started', notes: '', rating: 0, lastStudied: '' };
              return (
                <div key={node.id} className="px-4 py-3 border-b border-[var(--border-color)] last:border-none flex items-start gap-4 hover:bg-[var(--bg-hover)] transition-colors">
                  <div className="flex-1 min-w-0">
                    <button onClick={() => router.push(`/node/${node.id}`)}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-steel)] transition-colors text-left">
                      {node.name}
                    </button>
                    <div className="text-[10px] text-[var(--text-muted)] mt-0.5 font-mono">{node.year} · {node.summary.substring(0, 30)}...</div>
                  </div>
                  <select value={entry.status} onChange={e => updateNode(node.id, 'status', e.target.value)}
                    className={`text-xs px-2 py-1 rounded border border-[var(--border-color)] bg-[var(--bg-hover)] outline-none ${statusClass[entry.status]}`}>
                    {Object.entries(statusLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(r => (
                      <button key={r} onClick={() => updateNode(node.id, 'rating', entry.rating === r ? 0 : r)}
                        className={`text-sm ${r <= entry.rating ? 'text-[#C4904A]' : 'text-[var(--text-muted)]'} hover:text-[#C4904A] transition-colors`}>
                        {r <= entry.rating ? '★' : '☆'}
                      </button>
                    ))}
                  </div>
                  <textarea value={entry.notes} onChange={e => updateNode(node.id, 'notes', e.target.value)}
                    placeholder="笔记..."
                    className="w-28 h-7 text-xs bg-[var(--bg-hover)] border border-[var(--border-color)] rounded px-2 py-1 resize-none outline-none text-[var(--text-secondary)] placeholder:text-[var(--text-muted)]"
                  />
                  {entry.lastStudied && <span className="text-[10px] text-[var(--text-muted)] whitespace-nowrap pt-1">{entry.lastStudied}</span>}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
