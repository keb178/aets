'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAllCourses, getAllNodes, getAllEras, projectInfo } from '@/lib/data';

export default function CourseMappingPage() {
  const router = useRouter();
  const courses = getAllCourses();
  const nodes = getAllNodes();
  const eras = getAllEras();
  const [eraFilter, setEraFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const getNodeNames = (nodeIds: string[]) => nodeIds.map(id => nodes.find(n => n.id === id)).filter(Boolean);
  const filtered = courses.filter(c => {
    if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false;
    if (eraFilter !== 'all') {
      const relatedNodes = getNodeNames(c.relatedTimelineNodes);
      if (!relatedNodes.some(n => n && n.era === eraFilter)) return false;
    }
    return true;
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">课程内容 → AI 发展时间线映射表</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1 font-mono">{projectInfo.courseRepo}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: '课程总数', value: courses.length },
          { label: '已映射', value: courses.filter(c => c.relatedTimelineNodes.length > 0).length },
          { label: '高优先级', value: courses.filter(c => c.priority === 'high').length },
          { label: '中优先级', value: courses.filter(c => c.priority === 'medium').length },
        ].map(s => (
          <div key={s.label} className="industrial-panel p-3">
            <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">{s.label}</div>
            <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-0.5">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="industrial-panel p-4 mb-6 flex items-center gap-4">
        <span className="text-xs text-[var(--text-muted)]">筛选：</span>
        <select value={eraFilter} onChange={e => setEraFilter(e.target.value)}
                className="btn-industrial text-xs px-3 py-1.5">
          <option value="all">全部时代</option>
          {eras.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}
                className="btn-industrial text-xs px-3 py-1.5">
          <option value="all">全部优先级</option>
          <option value="high">高优先级</option>
          <option value="medium">中优先级</option>
          <option value="low">低优先级</option>
        </select>
        <span className="text-xs text-[var(--text-muted)] ml-auto">共 {filtered.length} 条</span>
      </div>

      {/* Table */}
      <div className="industrial-panel overflow-x-auto">
        <table className="data-table w-full">
          <thead>
            <tr>
              <th>课程文件名</th>
              <th>课程主题</th>
              <th>对应 AI 技术节点</th>
              <th>学习优先级</th>
              <th>学习状态</th>
              <th>课程类型</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td className="max-w-[200px] truncate text-xs font-mono text-[var(--text-secondary)]" title={c.filePath}>{c.filePath.split('/').pop()}</td>
                <td className="text-sm">{c.topic}</td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {getNodeNames(c.relatedTimelineNodes).map(n => n && (
                      <span key={n.id} className="text-xs cursor-pointer hover:underline" style={{color:'var(--accent-steel)'}}
                            onClick={() => router.push(`/node/${n.id}`)}>{n.name}</span>
                    ))}
                    {c.relatedTimelineNodes.length === 0 && <span className="text-xs text-[var(--text-muted)]">—</span>}
                  </div>
                </td>
                <td>
                  <span className="era-badge text-[10px]" style={{
                    backgroundColor: c.priority==='high' ? 'rgba(201,112,112,0.15)' : c.priority==='medium' ? 'rgba(196,144,74,0.15)' : 'rgba(99,109,131,0.15)',
                    color: c.priority==='high' ? '#C97070' : c.priority==='medium' ? '#C4904A' : '#636D83',
                  }}>{c.priority === 'high' ? '高' : c.priority === 'medium' ? '中' : '低'}</span>
                </td>
                <td><span className={`text-xs status-${c.learningStatus}`}>{c.learningStatus === 'not_started' ? '未开始' : c.learningStatus}</span></td>
                <td><span className="text-xs text-[var(--text-muted)]">{c.courseType === 'notebook' ? 'Notebook' : c.courseType === 'slide' ? '课件' : c.courseType === 'code' ? '代码' : '其他'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && <div className="text-center py-8 text-[var(--text-muted)] text-sm">无匹配的课程映射</div>}
    </div>
  );
}
