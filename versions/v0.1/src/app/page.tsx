'use client';

import { getAllNodes, getAllEras, getAllCourses, eraColorMap, projectInfo } from '@/lib/data';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const nodes = getAllNodes();
  const eras = getAllEras();
  const courses = getAllCourses();
  const eraOrder = ['early-ai','machine-learning','deep-learning','transformer','llm-agent','industrial-ai'];
  const milestoneNodes = nodes.filter(n => n.influence >= 9).slice(0, 6);

  return (
    <div className="max-w-6xl">
      {/* Header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg border border-[var(--accent-steel)] flex items-center justify-center" style={{backgroundColor:'rgba(107,143,173,0.12)'}}>
            <span className="font-mono text-sm font-bold text-[var(--accent-steel)]">A</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">AI 文明演化与工业智能知识系统</h1>
            <p className="text-[var(--text-secondary)] text-sm font-mono tracking-wide">AI Evolution Timeline System · AETS</p>
          </div>
        </div>
        <p className="text-[var(--text-muted)] text-sm mt-2 max-w-2xl leading-relaxed">
          面向工程学习者的 AI 技术演化知识系统。从图灵测试到工业智能体，理解每项技术为什么出现、解决了什么问题、留下了什么新问题。
        </p>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-4 gap-4 mb-10">
        {[
          { label: '技术节点', value: nodes.length, sub: '6 大时代' },
          { label: '课程内容', value: courses.length, sub: `${courses.filter(c=>c.priority==='high').length} 项高优先级` },
          { label: '演化关系', value: 30, sub: '技术演进路径' },
          { label: '时代覆盖', value: eras.length, sub: '1950 — 现在' },
        ].map(s => (
          <div key={s.label} className="industrial-panel p-4">
            <div className="text-[var(--text-muted)] text-xs font-mono tracking-wider mb-1">{s.label}</div>
            <div className="text-3xl font-bold text-[var(--text-primary)] font-mono">{s.value}</div>
            <div className="text-[var(--text-secondary)] text-xs mt-1">{s.sub}</div>
          </div>
        ))}
      </section>

      {/* Six AI Eras */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-[var(--accent-steel)] inline-block"></span>六大 AI 时代
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {eraOrder.map((eid, idx) => {
            const era = eras.find(e => e.id === eid)!;
            const c = eraColorMap[eid];
            const count = nodes.filter(n => n.era === eid).length;
            return (
              <div key={eid} className="industrial-panel node-card p-5 block cursor-pointer" style={{borderLeft:`3px solid ${c.badge}`}}
                   onClick={() => router.push(`/timeline?era=${eid}`)}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold tracking-wider" style={{color:c.border}}>{era.nameEn}</span>
                  <span className="text-[10px] text-[var(--text-muted)] font-mono">{era.period}</span>
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{era.name}</h3>
                <p className="text-[var(--text-secondary)] text-xs leading-relaxed line-clamp-2">{era.description}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[10px] text-[var(--text-muted)]">{count} 个技术节点</span>
                  <div className="flex gap-1">
                    {Array.from({length: Math.min(count, 5)}).map((_, i) => (
                      <span key={i} className="w-2 h-2 rounded-full" style={{backgroundColor:c.badge, opacity:0.6}}></span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Milestone Technologies */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-[var(--accent-steel)] inline-block"></span>核心里程碑技术
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {milestoneNodes.map(node => {
            const c = eraColorMap[node.era];
            return (
              <div key={node.id} className="industrial-panel node-card p-4 block cursor-pointer"
                   onClick={() => router.push(`/node/${node.id}`)}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-xs font-mono text-[var(--text-muted)]">{node.year}</span>
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mt-0.5">{node.name}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-mono shrink-0 node-breathe"
                       style={{backgroundColor:c.bg, border:`2px solid ${c.badge}`, color:c.border}}>
                    {node.influence}
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] text-xs leading-relaxed line-clamp-2">{node.summary}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Course Repo Status */}
      <section>
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-[#85A98F] inline-block"></span>课程仓库接入状态
        </h2>
        <div className="industrial-panel p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#85A98F] node-breathe"></div>
              <span className="text-sm text-[var(--text-primary)] font-mono">{projectInfo.courseRepo}</span>
            </div>
            <span className="era-badge" style={{backgroundColor:'rgba(133,169,143,0.15)', color:'#85A98F'}}>已接入</span>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-4">
            {[
              {label:'课件数量', value: courses.filter(c=>c.courseType==='slide').length},
              {label:'Notebook 实践', value: courses.filter(c=>c.courseType==='notebook').length},
              {label:'代码项目', value: courses.filter(c=>c.courseType==='code').length},
              {label:'映射到节点', value: courses.filter(c=>c.relatedTimelineNodes.length>0).length},
            ].map(s => (
              <div key={s.label}>
                <div className="text-[var(--text-muted)] text-[10px] font-mono tracking-wider">{s.label}</div>
                <div className="text-xl font-bold text-[var(--text-primary)] font-mono mt-0.5">{s.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
            <a className="text-xs text-[var(--accent-steel)] hover:underline no-underline cursor-pointer"
               onClick={() => router.push('/course-mapping')}>查看完整课程映射表 →</a>
          </div>
        </div>
      </section>
    </div>
  );
}
