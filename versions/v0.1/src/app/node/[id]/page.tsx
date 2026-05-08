'use client';

import { useParams, useRouter } from 'next/navigation';
import { getNodeById, getEraById, getEdgesByNode, getAllNodes, getCoursesByNode, eraColorMap, getAllCourses } from '@/lib/data';

export default function NodeDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const node = getNodeById(id);
  const allNodes = getAllNodes();

  if (!node) {
    return (
      <div className="text-center py-20">
        <div className="text-4xl font-mono text-[var(--text-muted)] mb-4">404</div>
        <div className="text-[var(--text-secondary)] mb-4">节点未找到</div>
        <button onClick={() => router.push('/')} className="btn-industrial">返回 Dashboard</button>
      </div>
    );
  }

  const era = getEraById(node.era);
  const colors = eraColorMap[node.era];
  const { outgoing, incoming } = getEdgesByNode(node.id);
  const courses = getCoursesByNode(node.id);

  const getNodeName = (nid: string) => allNodes.find(n => n.id === nid)?.name || nid;

  return (
    <div className="max-w-4xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
        <button onClick={() => router.back()} className="hover:text-[var(--accent-steel)] transition-colors">← 返回</button>
        <span>/</span>
        <button onClick={() => router.push('/timeline')} className="hover:text-[var(--accent-steel)] transition-colors">时间轴</button>
        <span>/</span>
        <span style={{color:colors.text}}>{node.name}</span>
      </div>

      {/* Header */}
      <div className="industrial-panel p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="era-badge" style={{backgroundColor:colors.bg, color:colors.text, border:`1px solid ${colors.border}33`}}>
                {era?.name || node.era}
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">{node.year}</span>
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">{node.name}</h1>
            <p className="text-sm mt-2 leading-relaxed" style={{color:colors.text}}>{node.summary}</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold font-mono node-breathe"
                 style={{backgroundColor:colors.bg, border:`2px solid ${colors.badge}`, color:colors.text}}>
              {node.influence}
            </div>
            <div className="text-[10px] text-[var(--text-muted)] mt-1">影响力</div>
          </div>
        </div>
      </div>

      {/* Description */}
      {node.description && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">技术简介</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{node.description}</p>
        </div>
      )}

      {/* Core Idea */}
      {node.coreIdea && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">核心思想</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{node.coreIdea}</p>
        </div>
      )}

      {/* Breakthrough */}
      {node.breakthrough && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">突破性贡献</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{node.breakthrough}</p>
        </div>
      )}

      {/* Two column: solved / new problems */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {node.solvedProblems && node.solvedProblems.length > 0 && (
          <div className="industrial-panel p-5">
            <h2 className="text-sm font-semibold text-[#85A98F] mb-3">✓ 解决了什么旧问题</h2>
            <ul className="space-y-2">
              {node.solvedProblems.map((p, i) => <li key={i} className="text-sm text-[var(--text-secondary)] flex gap-2"><span className="text-[#85A98F] shrink-0">✓</span>{p}</li>)}
            </ul>
          </div>
        )}
        {node.newProblems && node.newProblems.length > 0 && (
          <div className="industrial-panel p-5">
            <h2 className="text-sm font-semibold text-[#C97070] mb-3">⚠ 遗留了什么新问题</h2>
            <ul className="space-y-2">
              {node.newProblems.map((p, i) => <li key={i} className="text-sm text-[var(--text-secondary)] flex gap-2"><span className="text-[#C97070] shrink-0">⚠</span>{p}</li>)}
            </ul>
          </div>
        )}
      </div>

      {/* Contributors */}
      {node.keyContributors && node.keyContributors.length > 0 && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">关键贡献者</h2>
          <div className="flex flex-wrap gap-2">
            {node.keyContributors.map((c, i) => <span key={i} className="text-xs px-2.5 py-1 rounded" style={{backgroundColor:colors.bg, color:colors.text}}>{c}</span>)}
          </div>
        </div>
      )}

      {/* Learning Path */}
      {node.learningPath && node.learningPath.length > 0 && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">推荐学习路径</h2>
          <ol className="space-y-2">
            {node.learningPath.map((p, i) => <li key={i} className="text-sm text-[var(--text-secondary)] flex gap-2"><span className="text-[var(--accent-steel)] font-mono shrink-0">{i+1}.</span>{p}</li>)}
          </ol>
        </div>
      )}

      {/* Industrial Impact */}
      {node.industrialImpact && node.industrialImpact.length > 0 && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">工业应用关联</h2>
          <ul className="space-y-2">
            {node.industrialImpact.map((p, i) => <li key={i} className="text-sm text-[var(--text-secondary)] flex gap-2"><span className="text-[var(--accent-orange)] shrink-0">▸</span>{p}</li>)}
          </ul>
        </div>
      )}

      {/* Related Courses */}
      {courses.length > 0 && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">相关课程内容</h2>
          <ul className="space-y-2">
            {courses.map(c => (
              <li key={c.id} className="text-sm text-[var(--text-secondary)] flex items-center gap-2">
                <span className="text-[10px] px-1.5 py-0.5 rounded font-mono" style={{
                  backgroundColor: c.courseType==='slide' ? 'rgba(107,143,173,0.15)' : c.courseType==='notebook' ? 'rgba(133,169,143,0.15)' : 'rgba(196,144,74,0.15)',
                  color: c.courseType==='slide' ? '#6B8FAD' : c.courseType==='notebook' ? '#85A98F' : '#C4904A'
                }}>{c.courseType === 'slide' ? '课件' : c.courseType === 'notebook' ? 'Notebook' : '代码'}</span>
                <span>{c.title}</span>
                <span className="text-[var(--text-muted)]">— {c.topic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Related Tech Nodes */}
      {(incoming.length > 0 || outgoing.length > 0) && (
        <div className="industrial-panel p-5 mb-4">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">相关技术节点</h2>
          <div className="grid grid-cols-2 gap-4">
            {incoming.length > 0 && (
              <div>
                <h3 className="text-xs text-[var(--text-muted)] mb-2">前置技术（由此演化而来）</h3>
                <div className="space-y-2">
                  {incoming.map(e => (
                    <div key={e.id} className="flex items-center gap-2 text-sm cursor-pointer hover:text-[var(--accent-steel)]"
                         onClick={() => router.push(`/node/${e.source}`)}>
                      <span className="text-xs text-[var(--text-muted)]">←</span>
                      <span>{getNodeName(e.source)}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">({e.label})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {outgoing.length > 0 && (
              <div>
                <h3 className="text-xs text-[var(--text-muted)] mb-2">后继技术（影响了这些技术）</h3>
                <div className="space-y-2">
                  {outgoing.map(e => (
                    <div key={e.id} className="flex items-center gap-2 text-sm cursor-pointer hover:text-[var(--accent-steel)]"
                         onClick={() => router.push(`/node/${e.target}`)}>
                      <span className="text-xs text-[var(--text-muted)]">→</span>
                      <span>{getNodeName(e.target)}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">({e.label})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {node.tags.map(t => <span key={t} className="text-[10px] px-2 py-0.5 rounded" style={{backgroundColor:'rgba(45,54,72,0.5)', color:'var(--text-muted)'}}>#{t}</span>)}
      </div>
    </div>
  );
}
