'use client';

import Link from 'next/link';
import { getAllNodes, getAllEras, getNodesByEra, eraColorMap, getAllCourses, projectInfo } from '@/lib/data';
import { TechnologyNode } from '@/types';

export default function Dashboard() {
  const nodes = getAllNodes();
  const eras = getAllEras();
  const courses = getAllCourses();
  const milestones = nodes.filter(n => n.influence >= 9);
  const highPriorityCourses = courses.filter(c => c.priority === 'high');

  return (
    <div className="max-w-6xl">
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg border border-[var(--accent-steel)] flex items-center justify-center"
               style={{backgroundColor: 'rgba(107,143,173,0.12)'}}>
            <span className="font-mono text-sm font-bold text-[var(--accent-steel)]">A</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">{projectInfo.nameCn}</h1>
            <p className="text-[var(--text-secondary)] text-sm font-mono tracking-wide">{projectInfo.name} · AETS</p>
          </div>
        </div>
        <p className="text-[var(--text-muted)] text-sm mt-2 max-w-2xl leading-relaxed">
          面向工程学习者的 AI 技术演化知识系统。从图灵测试到工业智能体，
          理解每项技术为什么出现、解决了什么问题、留下了什么新问题。
        </p>
      </header>

      <section className="grid grid-cols-4 gap-4 mb-10">
        <div className="industrial-panel p-4">
          <div className="text-[var(--text-muted)] text-xs font-mono tracking-wider mb-1">技术节点</div>
          <div className="text-3xl font-bold text-[var(--text-primary)] font-mono">{nodes.length}</div>
          <div className="text-[var(--text-secondary)] text-xs mt-1">{eras.length} 大时代</div>
        </div>
        <div className="industrial-panel p-4">
          <div className="text-[var(--text-muted)] text-xs font-mono tracking-wider mb-1">课程内容</div>
          <div className="text-3xl font-bold text-[var(--text-primary)] font-mono">{courses.length}</div>
          <div className="text-[var(--text-secondary)] text-xs mt-1">{highPriorityCourses.length} 项高优先级</div>
        </div>
        <div className="industrial-panel p-4">
          <div className="text-[var(--text-muted)] text-xs font-mono tracking-wider mb-1">演化关系</div>
          <div className="text-3xl font-bold text-[var(--text-primary)] font-mono">30</div>
          <div className="text-[var(--text-secondary)] text-xs mt-1">技术演进路径</div>
        </div>
        <div className="industrial-panel p-4">
          <div className="text-[var(--text-muted)] text-xs font-mono tracking-wider mb-1">时代覆盖</div>
          <div className="text-3xl font-bold text-[var(--text-primary)] font-mono">{eras.length}</div>
          <div className="text-[var(--text-secondary)] text-xs mt-1">1950 — 现在</div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-[var(--accent-steel)] inline-block"></span>
          六大 AI 时代
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {eras.map((era, idx) => {
            const c = eraColorMap[era.id];
            const eraNodes = getNodesByEra(era.id);
            return (
              <Link key={era.id} href={`/timeline?era=${era.id}`}
                    className="industrial-panel node-card p-5 block no-underline"
                    style={{borderLeft: `3px solid ${c.badge}`}}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold tracking-wider" style={{color: c.text}}>{era.nameEn}</span>
                  <span className="text-[10px] text-[var(--text-muted)] font-mono">{era.period}</span>
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{era.name}</h3>
                <p className="text-[var(--text-secondary)] text-xs leading-relaxed line-clamp-2">{era.description}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[10px] text-[var(--text-muted)]">{eraNodes.length} 个技术节点</span>
                  <div className="flex gap-1">
                    {eraNodes.slice(0, 5).map(n => (
                      <span key={n.id} className="w-2 h-2 rounded-full" style={{backgroundColor: c.badge, opacity: 0.6}} />
                    ))}
                    {eraNodes.length > 5 && <span className="text-[10px] text-[var(--text-muted)]">+{eraNodes.length - 5}</span>}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-[var(--accent-steel)] inline-block"></span>
          核心里程碑技术
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {milestones.map(node => {
            const c = eraColorMap[node.era];
            return (
              <Link key={node.id} href={`/node/${node.id}`} className="industrial-panel node-card p-4 block no-underline">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-xs font-mono text-[var(--text-muted)]">{node.year}</span>
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mt-0.5">{node.name}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-mono shrink-0 node-breathe"
                       style={{backgroundColor: c.bg, border: `2px solid ${c.badge}`, color: c.text}}>
                    {node.influence}
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] text-xs leading-relaxed line-clamp-2">{node.summary}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-[#85A98F] inline-block"></span>
          课程仓库接入状态
        </h2>
        <div className="industrial-panel p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#85A98F] node-breathe"></div>
              <span className="text-sm text-[var(--text-primary)] font-mono">{projectInfo.courseRepo}</span>
            </div>
            <span className="era-badge" style={{backgroundColor: 'rgba(133,169,143,0.15)', color: '#85A98F'}}>已接入</span>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-4">
            <div>
              <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">课件数量</div>
              <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-0.5">{courses.filter(c => c.courseType === 'slide').length}</div>
            </div>
            <div>
              <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">Notebook 实践</div>
              <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-0.5">{courses.filter(c => c.courseType === 'notebook').length}</div>
            </div>
            <div>
              <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">代码项目</div>
              <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-0.5">{courses.filter(c => c.courseType === 'code').length}</div>
            </div>
            <div>
              <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">映射到节点</div>
              <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-0.5">{courses.filter(c => c.relatedTimelineNodes.length > 0).length}</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
            <Link href="/course-mapping" className="text-xs text-[var(--accent-steel)] hover:underline no-underline">
              查看完整课程映射表 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
