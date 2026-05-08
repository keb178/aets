'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { getAllCourses, getAllNodes, getAllEras, getNodeById, eraColorMap } from '@/lib/data';
import { CourseKnowledgeNode } from '@/types';

export default function CourseMappingPage() {
  const courses = getAllCourses();
  const nodes = getAllNodes();
  const eras = getAllEras();
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return courses.filter(c => {
      if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false;
      if (statusFilter !== 'all' && c.learningStatus !== statusFilter) return false;
      if (eraFilter !== 'all') {
        const hasNodeInEra = c.relatedTimelineNodes.some(nid => {
          const n = getNodeById(nid);
          return n && n.era === eraFilter;
        });
        if (!hasNodeInEra) return false;
      }
      return true;
    });
  }, [courses, eraFilter, priorityFilter, statusFilter]);

  const highPriority = courses.filter(c => c.priority === 'high').length;
  const mapped = courses.filter(c => c.relatedTimelineNodes.length > 0).length;

  const courseTypeLabel: Record<string, string> = {
    slide: '课件', notebook: 'Notebook', code: '代码', document: '文档', other: '其他',
  };

  const priorityLabel: Record<string, string> = { high: '高', medium: '中', low: '低' };
  const statusLabel: Record<string, string> = { not_started: '未开始', in_progress: '学习中', completed: '已完成', reviewing: '复习中' };

  return (
    <div className="min-h-full">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">课程内容 → AI 发展时间线映射表</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          来源：<a href="https://github.com/nucleusbiao/artifical-intelligence-course" target="_blank"
                  className="text-[var(--accent-steel)] hover:underline">nucleusbiao/artifical-intelligence-course</a>
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">课程总数</div>
          <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-1">{courses.length}</div>
        </div>
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">高优先级</div>
          <div className="text-xl font-bold text-[#C97070] font-mono mt-1">{highPriority}</div>
        </div>
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">已映射到节点</div>
          <div className="text-xl font-bold text-[var(--accent-steel)] font-mono mt-1">{mapped}</div>
        </div>
        <div className="industrial-panel p-3">
          <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">内容类型</div>
          <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-1">
            {courses.filter(c => c.courseType === 'notebook').length} NB / {courses.filter(c => c.courseType === 'code').length} C
          </div>
        </div>
      </div>

      <div className="industrial-panel p-4 mb-6 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-muted)]">技术时代：</span>
          <select value={eraFilter} onChange={e => setEraFilter(e.target.value)}
                  className="bg-[var(--bg-card)] text-[var(--text-primary)] text-xs border border-[var(--border-color)] rounded px-2 py-1.5">
            <option value="all">全部</option>
            {eras.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-muted)]">优先级：</span>
          <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}
                  className="bg-[var(--bg-card)] text-[var(--text-primary)] text-xs border border-[var(--border-color)] rounded px-2 py-1.5">
            <option value="all">全部</option>
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-muted)]">学习状态：</span>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                  className="bg-[var(--bg-card)] text-[var(--text-primary)] text-xs border border-[var(--border-color)] rounded px-2 py-1.5">
            <option value="all">全部</option>
            <option value="not_started">未开始</option>
            <option value="in_progress">学习中</option>
            <option value="completed">已完成</option>
          </select>
        </div>
        <span className="text-xs text-[var(--text-muted)] ml-auto">找到 {filtered.length} 项</span>
      </div>

      <div className="industrial-panel overflow-x-auto">
        <table className="data-table w-full">
          <thead>
            <tr>
              <th>课程文件名</th>
              <th>课程主题</th>
              <th>对应 AI 技术节点</th>
              <th>优先级</th>
              <th>学习状态</th>
              <th>类型</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td className="text-xs text-[var(--text-secondary)] font-mono max-w-[200px] truncate" title={c.filePath}>
                  {c.filePath.split('/').pop()}
                </td>
                <td className="text-sm">{c.topic}</td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {c.relatedTimelineNodes.map(nid => {
                      const n = getNodeById(nid);
                      if (!n) return null;
                      const ec = eraColorMap[n.era];
                      return (
                        <Link key={nid} href={`/node/${nid}`}
                              className="text-xs px-1.5 py-0.5 rounded no-underline transition-opacity hover:opacity-80"
                              style={{ backgroundColor: ec.bg, border: `1px solid ${ec.border}40`, color: ec.text }}>
                          {n.name}
                        </Link>
                      );
                    })}
                  </div>
                </td>
                <td>
                  <span className={`era-badge ${
                    c.priority === 'high' ? 'text-[#C97070]' : c.priority === 'medium' ? 'text-[#C4904A]' : 'text-[var(--text-muted)]'
                  }`} style={{ backgroundColor: c.priority === 'high' ? 'rgba(201,112,112,0.12)' : c.priority === 'medium' ? 'rgba(196,144,74,0.12)' : 'rgba(99,109,131,0.12)' }}>
                    {priorityLabel[c.priority]}
                  </span>
                </td>
                <td><span className={`status-${c.learningStatus} text-xs`}>{statusLabel[c.learningStatus]}</span></td>
                <td><span className="text-xs text-[var(--text-muted)]">{courseTypeLabel[c.courseType]}</span></td>
                <td className="text-xs text-[var(--text-muted)] max-w-[100px] truncate">{c.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
